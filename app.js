// app.js — module

const btnShare = document.getElementById('btnShare');
const viewerPrev = document.getElementById('viewerPrev');
const viewerNext = document.getElementById('viewerNext');

let gallery = [];
let currentIndex = 0;
let autoplay = true;
let refreshTimer = null;

// Utility: shows loader
function showLoader(msg = 'Loading…') {
    loader.textContent = msg;
    loader.classList.remove('hidden');
}
function hideLoader() {
    loader.classList.add('hidden');
}

// Attempt to fetch album via Imgur API if client id present
async function fetchImgurApi(albumId) {
    if (!OWNER_IMGUR_CLIENT_ID) throw new Error('No client id');
    const res = await fetch(`https://api.imgur.com/3/album/${albumId}/images`, {
        headers: { Authorization: `Client-ID ${OWNER_IMGUR_CLIENT_ID}` }
    });
    if (!res.ok) throw new Error('Imgur API error');
    const j = await res.json();
    return j.data.map(it => ({ link: it.link, type: it.type || 'image/jpeg' }));
}

// Fallback: fetch album page HTML and parse i.imgur.com links
async function fetchImgurPage(albumId) {
    const url = `https://imgur.com/a/${albumId}/layout/blog`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed getting album page');

    const text = await res.text();
    const unescaped = text.replace(/\u002F/g, '/');

    const matches = unescaped.match(
        /https?:\/\/i\.imgur\.com\/[A-Za-z0-9]+\.(?:jpg|jpeg|png|gif|mp4)/g
    );

    if (!matches) throw new Error('No images found on album page');

    const uniq = Array.from(new Set(matches));
    return uniq.map(link => ({
        link,
        type: link.endsWith('.mp4') ? 'video/mp4' : 'image/jpeg'
    }));
}

// Primary loader
async function loadAlbum() {
    showLoader('Fetching Imgur album…');
    try {
        let items = [];

        try {
            items = await fetchImgurApi(ALBUM_ID);
        } catch (e) {
            console.warn('Imgur API failed — falling back', e.message);
            items = await fetchImgurPage(ALBUM_ID);
        }

        if (!Array.isArray(items) || items.length === 0)
            throw new Error('No items');

        gallery = items;
        renderGallery();
        hideLoader();
    } catch (err) {
        console.error(err);

        // fallback local json
        try {
            const fallback = await fetch('assets/imgur.json');
            if (fallback.ok) {
                const arr = await fallback.json();
                gallery = arr;
                renderGallery();
                hideLoader();
                return;
            }
        } catch (e) { }

        hideLoader();
        masonry.innerHTML =
            '<div class="card">Failed to load album. Add Imgur Client ID or assets/imgur.json.</div>';
    }
}

function renderGallery() {
    masonry.innerHTML = '';

    gallery.forEach((it, idx) => {
        const card = document.createElement('div');
        card.className = 'card';

        const isVideo =
            (it.type && it.type.includes('video')) ||
            it.link.endsWith('.mp4');

        if (isVideo) {
            const v = document.createElement('video');
            v.src = it.link;
            v.controls = true;
            v.preload = 'metadata';
            v.style.display = 'block';
            card.appendChild(v);
        } else {
            const img = document.createElement('img');
            img.src = it.link;
            img.loading = 'lazy';
            img.alt = 'img';
            card.appendChild(img);
        }

        const meta = document.createElement('div');
        meta.className = 'meta';

        const copyBtn = document.createElement('button');
        copyBtn.textContent = 'Copy Link';
        copyBtn.onclick = () => {
            navigator.clipboard.writeText(it.link);
            alert('Link copied');
        };

        const dlBtn = document.createElement('button');
        dlBtn.textContent = 'Download';
        dlBtn.onclick = () => downloadURL(it.link);

        const viewBtn = document.createElement('button');
        viewBtn.textContent = 'View';
        viewBtn.onclick = () => openViewer(idx);

        meta.appendChild(copyBtn);
        meta.appendChild(dlBtn);
        meta.appendChild(viewBtn);

        card.appendChild(meta);
        masonry.appendChild(card);
    });
}

// Viewer navigation
function openViewer(idx) {
    currentIndex = idx;
    updateViewer();
    viewer.classList.remove('hidden');
}

function closeViewer() {
    viewer.classList.add('hidden');
}

// Update viewer content
function updateViewer() {
    const item = gallery[currentIndex];
    if (!item) return;

    viewerContent.innerHTML = '';
    if (item.type.includes('video')) {
        const v = document.createElement('video');
        v.src = item.link;
        v.controls = true;
        v.autoplay = autoplay;
        v.style.maxWidth = '100%';
        viewerContent.appendChild(v);
    } else {
        const img = document.createElement('img');
        img.src = item.link;
        img.style.maxWidth = '100%';
        img.style.maxHeight = '80vh';
        viewerContent.appendChild(img);
    }
}

// Next / Previous buttons
viewerPrev.onclick = () => {
    currentIndex = (currentIndex - 1 + gallery.length) % gallery.length;
    updateViewer();
};

viewerNext.onclick = () => {
    currentIndex = (currentIndex + 1) % gallery.length;
    updateViewer();
};

// Auto-refresh / auto-play slideshow
function startAutoPlay(interval = 5000) {
    if (refreshTimer) clearInterval(refreshTimer);
    refreshTimer = setInterval(() => {
        currentIndex = (currentIndex + 1) % gallery.length;
        updateViewer();
    }, interval);
}

function stopAutoPlay() {
    if (refreshTimer) clearInterval(refreshTimer);
}

// Share button
btnShare.onclick = () => {
    const item = gallery[currentIndex];
    if (!item) return;
    if (navigator.share) {
        navigator.share({
            title: 'Check out this image/video',
            url: item.link
        }).catch(console.error);
    } else {
        prompt('Copy this link to share:', item.link);
    }
};

// Utility: download URL
function downloadURL(url) {
    const a = document.createElement('a');
    a.href = url;
    a.download = url.split('/').pop();
    a.click();
}

// Initial load
document.addEventListener('DOMContentLoaded', () => {
    loadAlbum();
});
