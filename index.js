const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const app = express();



app.use(cors())
app.use(express.json());

mongoose.connect("mongodb+srv://kishoregoutham00_db_user:Mongo1234@cluster0.gjk5tsd.mongodb.net/blogdb?appName=Cluster0").then(()=> console.log("db started")).catch((err)=>console.log(err))

let blogschema = new mongoose.Schema({
    title:String,
    content:String,
    date:String,
    likes:Number
});

const Blog = mongoose.model("blog",blogschema,"blogs")


app.post("/blog", async(req,res)=>{
    try{
    let {title,content,date,likes} = req.body;
    let newBlog = new Blog({title,content,date,likes});
    let saved = await newBlog.save()
   return  res.status(201).send({success:true,saved})
    }catch(err){
    console.log(err)
     return res.status(400).send({success:false})
    }
})

app.get("/blog", async (req,res)=>{
   try{
    let blog = await Blog.find();
    return  res.status(200).send(blog)
   }catch(err){
    return res.status(400).send({success:false})
   }
})

app.patch("/blog/:id", async(req,res)=>{
    try{
        let {id} = req.params;
        let blog = await Blog.findOne({_id:id});
        if(!blog){
            return res.status(400).send("blog doesnt exist")
        }
        let result = await Blog.updateOne({_id:id},{$inc:{likes:1}})
        return  res.status(200).send(result)
    }catch(err){
        return res.status(400).send({success:false})
    }
})

app.delete("/blog/:id", async (req,res)=>{
      try{
        let {id} = req.params;
        let blog = await Blog.findOne({_id:id});
        if(!blog){
            return res.status(400).send("blog doesnt exist")
        }
        let result = await Blog.deleteOne({_id:id})
        return  res.status(200).send(result)
    }catch(err){
        return res.status(400).send({success:false})
    }
})


app.listen(5000,()=>{
    console.log("server started")
})