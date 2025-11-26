// Basic sharing functions
function shareWhatsApp() {
const url = window.location.href;
window.open(`https://wa.me/?text=${encodeURIComponent(url)}`);
}


function shareFacebook() {
const url = window.location.href;
window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`);
}


function shareDirect() {
navigator.clipboard.writeText(window.location.href);
alert("Link copied!");
}


// Imgur loader
async function loadImgurImage(id) {
const img = await fetchImgur(id);
document.getElementById("preview-image").src = img;
}
