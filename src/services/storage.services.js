const {ImageKit}=require("@imagekit/nodejs")


const ImageKitCLient=new ImageKit({
    privateKey:process.env.IMAGEKIT_PRIVATE_KEY,
})

async function uploadFile(file){
    //console.log(buffer);
    const result=await ImageKitCLient.files.upload({
        file,
        file:file.toString("base64"),
        fileName:"music_"+Date.now(),
        folder:"spotify"
    })
    return result;
}

module.exports=uploadFile;