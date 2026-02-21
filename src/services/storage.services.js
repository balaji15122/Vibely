const {ImageKit}=require("@imagekit/nodejs")

let imageKitClient;

function getImageKitClient() {
    if (imageKitClient) {
        return imageKitClient;
    }

    const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;

    if (!privateKey) {
        throw new Error("IMAGEKIT_PRIVATE_KEY is not configured");
    }

    imageKitClient = new ImageKit({ privateKey });
    return imageKitClient;
}

async function uploadFile(file){
    const client = getImageKitClient();
    const result=await client.files.upload({
        file,
        file:file.toString("base64"),
        fileName:"music_"+Date.now(),
        folder:"spotify"
    })
    return result;
}

module.exports=uploadFile;
