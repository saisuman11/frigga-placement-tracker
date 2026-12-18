const mongoose=require('mongoose');
const {STATUSES}=require('../utils/validate');
const schema=new mongoose.Schema({
  company:{type:String,required:true,trim:true},
  role:{type:String,required:true,trim:true},
  location:{type:String,trim:true,default:''},
  status:{type:String,enum:STATUSES,default:'Applied'},
  appliedDate:{type:Date,default:Date.now},
  ctc:{type:Number,min:0,default:null},
  notes:{type:String,trim:true,default:''},
  link:{type:String,trim:true,default:''},
},{timestamps:true});
module.exports=mongoose.models.Application||mongoose.model('Application',schema);
