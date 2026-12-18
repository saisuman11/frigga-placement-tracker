require('dotenv').config();
const express=require('express');
const cors=require('cors');
const mongoose=require('mongoose');
const path=require('path');
const fs=require('fs');
const applications=require('./routes/applications');
const app=express();
app.use(cors({origin:process.env.CLIENT_URL||true}));
app.use(express.json());
app.get('/api/health',(req,res)=>res.json({status:'ok',database:mongoose.connection.readyState===1?'mongodb':'in-memory-fallback'}));
app.use('/api/applications',applications);
const dist=path.join(__dirname,'..','client','dist');
if(fs.existsSync(dist)){app.use(express.static(dist));app.get('*',(req,res)=>res.sendFile(path.join(dist,'index.html')));}
app.use((req,res)=>res.status(404).json({error:'Route not found'}));
// eslint-disable-next-line no-unused-vars
app.use((err,req,res,next)=>{console.error(err);res.status(500).json({error:'Internal server error'});});
const PORT=process.env.PORT||5000;
async function start(){
  if(process.env.MONGODB_URI){
    try{await mongoose.connect(process.env.MONGODB_URI,{serverSelectionTimeoutMS:3000});console.log('MongoDB connected');}
    catch(e){console.warn('MongoDB unavailable, using in-memory fallback:',e.message);}
  } else console.warn('No MONGODB_URI, using in-memory fallback');
  app.listen(PORT,()=>console.log(`Server running on http://localhost:${PORT}`));
}
if(require.main===module) start();
module.exports=app;
