const D=require('../data.js');
function find(id){
 let p=D.PACKAGES.find(x=>x.id===id);if(p)return{name:'Green Fever '+p.name,price:p.price};
 p=D.PRODUCTS.find(x=>x.id===id);if(p)return{name:p.name,price:p.price};
 for(const s of D.SERVICES)if(id.startsWith(s.id+'-')){const o=s.opts.find(([n])=>n===id.slice(s.id.length+1));if(o)return{name:s.name+': '+o[0],price:o[1]}}
 return null}
module.exports=async(req,res)=>{
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
 const {name='',email='',items=[]}=req.body||{};
 if(!/^\S+@\S+\.\S+$/.test(email)||!Array.isArray(items)||!items.length)return res.status(400).json({error:'Invalid order.'});
 let total=0;const lines=[];
 for(const i of items){const f=find(String(i.id)),q=Math.min(Math.max(parseInt(i.q)||0,1),50);if(!f)return res.status(400).json({error:'An item in your cart is no longer available.'});total+=f.price*q;lines.push(`${q} x ${f.name}`)}
 try{
  const r=await fetch('https://api.paystack.co/transaction/initialize',{method:'POST',headers:{Authorization:'Bearer '+process.env.PAYSTACK_SECRET_KEY,'Content-Type':'application/json'},
   body:JSON.stringify({email,amount:total*100,currency:'ZAR',callback_url:`https://${req.headers.host}/thank-you`,metadata:{customer:name,items:lines.join('; ')}})});
  const d=await r.json();if(!d.status)throw new Error(d.message);
  res.status(200).json({url:d.data.authorization_url});
 }catch(e){console.error(e);res.status(500).json({error:'Could not start payment. Please try again.'})}
};
