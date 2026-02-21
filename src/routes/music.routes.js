const express=require('express')
const musicController=require('../controllers/music.controllers.js')
const router=express.Router()
const authMiddleware=require('../middlewares/auth.middlewares.js')

const multer=require('multer')

const upload=multer({storage:multer.memoryStorage()})

router.post("/upload",authMiddleware.authArtist, upload.single("music"), musicController.createMusic)
router.post("/album",authMiddleware.authArtist, musicController.createAlbum)
router.get("/",authMiddleware.authUser, musicController.getAllMusic)
router.get("/albums",authMiddleware.authUser,musicController.getAllAlbums)
router.get("/albums/:albumId",authMiddleware.authUser,musicController.getAlbumById)
module.exports=router
