const express=require('express');
const authRoutes=require('./routes/auth.routes.js')
const musicRoutes=require('./routes/music.routes.js')
const cookieParser = require('cookie-parser')
const app=express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())

app.use((req, res, next) => {
    const baseAllowedOrigins = ["http://localhost:5173", "http://127.0.0.1:5173"];
    const envOrigins = (process.env.CORS_ORIGINS || "")
        .split(",")
        .map((origin) => origin.trim())
        .filter(Boolean);
    const allowedOrigins = [...baseAllowedOrigins, ...envOrigins];
    const origin = req.headers.origin;

    if (!origin) {
        return next();
    }

    const isAllowed =
        allowedOrigins.includes(origin) ||
        origin.endsWith(".vercel.app");

    if (isAllowed) {
        res.header("Access-Control-Allow-Origin", origin);
        res.header("Access-Control-Allow-Credentials", "true");
        res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
        res.header("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
    }

    if (req.method === "OPTIONS") {
        return res.sendStatus(isAllowed ? 204 : 403);
    }

    next();
})

app.get("/", (req, res) => {
    res.status(200).json({
        ok: true,
        message: "Vibely API is running",
        health: "/api/health"
    });
});

app.get("/api/health", (req, res) => {
    res.status(200).json({ ok: true });
});


app.use("/api/auth",authRoutes)
app.use("/api/music",musicRoutes)

module.exports=app
