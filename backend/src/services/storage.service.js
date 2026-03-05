const ImageKit = require('imagekit');

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

async function uploadfile(file, filename) {
 
        const result = await imagekit.upload({
            file: file, // Use the buffer from multer's memory storage
            fileName: filename,
        });
        return result; // Return the URL of the uploaded image
    }

module.exports = { uploadfile };