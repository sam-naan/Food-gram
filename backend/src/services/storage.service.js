const ImageKit = require('imagekit');

let imagekit = null;

function getImageKit() {
    if (!imagekit) {
        const publicKey = process.env.IMAGEKIT_PUBLIC_KEY;
        const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
        const urlEndpoint = process.env.IMAGEKIT_URL_ENDPOINT;

        if (!publicKey || !privateKey || !urlEndpoint) {
            throw new Error('ImageKit credentials are not configured');
        }

        imagekit = new ImageKit({
            publicKey,
            privateKey,
            urlEndpoint
        });
    }

    return imagekit;
}

async function uploadfile(file, filename) {
    const client = getImageKit();
    const result = await client.upload({
        file: file, // Use the buffer from multer's memory storage
        fileName: filename,
    });
    return result; // Return the URL of the uploaded image
}

module.exports = { uploadfile };