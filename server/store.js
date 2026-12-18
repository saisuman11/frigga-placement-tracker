// In-memory fallback used when MongoDB is not available.
let items=[]; let seq=1;
module.exports={
  list:()=>[...items],
  get:id=>items.find(x=>x.id===id),
  create:data=>{const item={id:String(seq++),...data,createdAt:new Date(),updatedAt:new Date()};items.push(item);return item;},
  update:(id,data)=>{const i=items.findIndex(x=>x.id===id);if(i<0)return null;items[i]={...items[i],...data,updatedAt:new Date()};return items[i];},
  remove:id=>{const i=items.findIndex(x=>x.id===id);if(i<0)return false;items.splice(i,1);return true;},
  _reset:()=>{items=[];seq=1;}
};
