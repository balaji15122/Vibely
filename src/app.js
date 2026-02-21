const express=require('express');
const authRoutes=require('./routes/auth.routes.js')
const musicRoutes=require('./routes/music.routes.js')
const cookieParser = require('cookie-parser')
const app=express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())

app.use((req, res, next) => {
    const allowedOrigins = ["http://localhost:5173", "http://127.0.0.1:5173"];
    const origin = req.headers.origin;
    if (allowedOrigins.includes(origin)) {
        res.header("Access-Control-Allow-Origin", origin);
    }
    res.header("Access-Control-Allow-Credentials", "true");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
    res.header("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
    if (req.method === "OPTIONS") {
        return res.sendStatus(204);
    }
    next();
})




app.use("/api/auth",authRoutes)
app.use("/api/music",musicRoutes)

module.exports=app
