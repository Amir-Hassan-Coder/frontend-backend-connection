import express from 'express'
import cors from  'cors'

const app = express();

const port = 9119;
app.use(express.json())
app.use(cors())
app.get('/',(req,res)=>{
//  res.send('<h1>This is the home page</h1>')
res.json([
    { 
    id:1,
    name:'Amir khan',
    email:'amirkhan@gmail.com'
}, 

{ 
    id:2,
    name:'Jandal khan',
    email:'noyaan9119@gmail.com'
}, 


{ 
    id:3,
    name:'Fahad khan',
    email:'noyaan9119@gmail.com'
}, 


])
})

app.post('/',(req,res)=>{
    console.log('Data Resive from frontend recive' , req.body);
    
    res.send('<h2>Post Reqtes hogaay hai</h2>')
})


app.listen(port,()=>{
    console.log(`our server is running on this port ${port}`);
    
})