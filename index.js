const express = require("express");
const cors = require("cors");
const noteRoutes = require("./routes/note");
const connectMongoDB=require("./connection")
const app=express();
app.use(cors());
app.use(express.json());
app.use("/notes",noteRoutes);

connectMongoDB("mongodb://127.0.0.1:27017/notes-api")
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log(err));
app.listen(8000,()=>{
    console.log("server started");
})