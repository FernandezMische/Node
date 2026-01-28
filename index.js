import express from 'express';
// import mysql from 'mysql2/promise';

const app = express();

app.get('/product',(req,res)=>{
res.json({message: "this is a get products path"})
})

app.post('/product',(req,res)=>{
    res.json({message:"this is a post products path"})
})

app.delete('/product',(req,res)=>{
  res.json({message:"this is a delete products path"})
})

app.patch('/product',(req,res)=>{
  res.json({message:"this is a patch product path"})
})

app.get('/user',(req,res)=>{
res.json({message: "this is a get user path"})
})

app.post('/user',(req,res)=>{
    res.json({message:"this is a post user path"})
})

app.delete('/user',(req,res)=>{
  res.json({message:"this is a delete user path"})
})

app.patch('/user',(req,res)=>{
  res.json({message:"this is a patch user path"})
})
app.listen(3000, () => {
  console.log('http://localhost:3000');
});
