const app= require('./src/app.js');
const connectDB = require('./src/db/db.js');
require('dotenv').config();
connectDB();

const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>{
    console.log("server is running ")
})
