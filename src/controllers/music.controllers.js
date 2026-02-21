const albumModel=require('../models/album.model.js')
const uploadFile = require('../services/storage.services.js')
const musicModel=require('../models/music.model.js')

async function createMusic(req,res){
    if(!req.user || req.user.role !== 'artist'){
        return res.status(403).json({
            message:"you don't have access to artist music"
        })
    }

    const { title } = req.body;
    const file = req.file;

    if (!file) {
        return res.status(400).json({ message: "music file is required" });
    }

    const uploadResult = await uploadFile(file.buffer);
    const music = await musicModel.create({
        uri: uploadResult.url,
        title,
        artist: req.user.id,
    });
    return res.status(201).json({
        message: "music created successfully",
        music: {
            id: music._id,
            uri: music.uri,
            title: music.title,
            artist: music.artist,
        }
    });
}

async function createAlbum(req,res){
    if(!req.user || req.user.role !== 'artist'){
        return res.status(403).json({message:"you don't have access"})
    }

    const {title,musicIds}=req.body;

    const album=await albumModel.create({
        title,
        artist:req.user.id,
        musics:musicIds,
    })
    return res.status(201).json({
        message:"album created successfully",
        album:album._id,
        title:album.title,
        artist:album.artist,
        musics:album.musics
    })
}

async function getAllMusic(req,res){
    const musics=await musicModel.find().populate("artist")
    return res.status(200).json({
        message:"musics fetched Successfully",
        music:musics
    })
}

async function getAllAlbums(req,res){
    const albums = await albumModel
        .find()
        .select("title artist musics")
        .populate("artist","username email")
        .populate("musics")

    return res.status(200).json({
        message:"album fetched successfully",
        albums:albums,
    })
}

async function getAlbumById(req,res){
    const albumId=req.params.albumId;
    const album=await albumModel.findById(albumId).populate("artist","username email")
    return res.status(200).json({
        message:"album retrieved",
        album:album
    })
}

module.exports={createMusic,createAlbum,getAllMusic,getAllAlbums,getAlbumById}
