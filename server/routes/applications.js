const express=require('express');
const mongoose=require('mongoose');
const Application=require('../models/Application');
const store=require('../store');
const {validateApplication,computeStats}=require('../utils/validate');
const router=express.Router();
const useMongo=()=>mongoose.connection.readyState===1;
const normalize=a=>{const o=a.toObject?a.toObject():{...a};o.id=String(o._id||o.id);delete o._id;delete o.__v;return o;};
async function all(){ return useMongo()?(await Application.find().sort({createdAt:-1})).map(normalize):store.list().map(normalize).reverse(); }

router.get('/stats',async(req,res,next)=>{try{res.json(computeStats(await all()));}catch(e){next(e);}});
router.get('/',async(req,res,next)=>{
  try{
    let apps=await all();
    const {search='',status=''} = req.query;
    if(status) apps=apps.filter(a=>a.status===status);
    if(search){const q=search.toLowerCase();apps=apps.filter(a=>[a.company,a.role,a.location].join(' ').toLowerCase().includes(q));}
    res.json(apps);
  }catch(e){next(e);}
});
router.get('/:id',async(req,res,next)=>{
  try{
    const app=useMongo()?await Application.findById(req.params.id).catch(()=>null):store.get(req.params.id);
    if(!app) return res.status(404).json({error:'Application not found'});
    res.json(normalize(app));
  }catch(e){next(e);}
});
router.post('/',async(req,res,next)=>{
  try{
    const {errors,data}=validateApplication(req.body);
    if(errors.length) return res.status(400).json({error:errors.join('; '),errors});
    const created=useMongo()?await Application.create(data):store.create(data);
    res.status(201).json(normalize(created));
  }catch(e){next(e);}
});
router.put('/:id',async(req,res,next)=>{
  try{
    const {errors,data}=validateApplication(req.body);
    if(errors.length) return res.status(400).json({error:errors.join('; '),errors});
    const updated=useMongo()?await Application.findByIdAndUpdate(req.params.id,data,{new:true,runValidators:true}).catch(()=>null):store.update(req.params.id,data);
    if(!updated) return res.status(404).json({error:'Application not found'});
    res.json(normalize(updated));
  }catch(e){next(e);}
});
router.delete('/:id',async(req,res,next)=>{
  try{
    const ok=useMongo()?!!(await Application.findByIdAndDelete(req.params.id).catch(()=>null)):store.remove(req.params.id);
    if(!ok) return res.status(404).json({error:'Application not found'});
    res.status(204).send();
  }catch(e){next(e);}
});
module.exports=router;
