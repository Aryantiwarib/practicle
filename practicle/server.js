const express = require('express');
const ejs = require("ejs")
const router = require("./routes/Students")
const mongoose = require("mongoose")

const app = express();
const PORT = 3001;

app.use(express.urlencoded({extended:true}))


mongoose.mongoose.connect('mongodb://localhost:27017/practicle1')
  .then(() => console.log('MongoDB connected...'))
  .catch(err => console.log(err));

app.set('view engine','ejs')

app.use("/api",router)

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});