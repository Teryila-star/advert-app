// Fetch image from Imgur using public URL
async function fetchImgur(id) {
try {
const response = await fetch(`https://i.imgur.com/${id}.jpg`);
if (!response.ok) throw new Error("Image not found");
return response.url;
} catch (error) {
console.error(error);
return "assets/placeholder.jpg";
}
}
