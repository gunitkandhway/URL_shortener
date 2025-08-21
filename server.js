import express from "express";
import mongoose from "mongoose";
import {urlShort, getOriginalUrl} from "./Controllers/url.js"
const app=express();
const port=3000;
app.use(express.urlencoded({extended:true}));
mongoose.connect("mongodb+srv://kandhwaygunit:9U0hlnADNTNumxP4@cluster0.s2h6ssb.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0",
    {dbName: "kandhwaygunit"}
).then(()=>console.log("Connected to MongoDB"))
.catch((err)=>console.log("Error connecting to MongoDB", err));
app.get('/', (req, res) => {
    res.render("server.ejs",{shortUrl:null})
})
app.post('/shorten',urlShort);
app.get('/:shortCode',getOriginalUrl);

app.listen(port,()=>console.log(`Server is running on port ${port}`));