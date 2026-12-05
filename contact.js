const {esc,layout}=require('./_email');
const OFFICE=process.env.BREVO_SENDER_EMAIL||'office@getlinked.co.za';
const send=body=>fetch('https://api.brevo.com/v3/smtp/email',{method:'POST',headers:{'api-key':process.env.BREVO_API_KEY,'content-type':'application/json'},body:JSON.stringify({sender:{name:'LINK',email:OFFICE},...body})});
module.exports=async(req,res)=>{
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
 const {name='',email='',message='',website=''}=req.body||{};
 if(website)return res.status(200).json({ok:true}); // spam trap
 if(!name.trim()||!/^\S+@\S+\.\S+$/.test(email)||!message.trim()||message.length>5000)return res.status(400).json({error:'Please fill in your name, a valid email and a message.'});
 try{
  const a=await send({to:[{email:OFFICE,name:'LINK office'}],replyTo:{email,name},subject:`New contact from ${name}`,
   htmlContent:layout('Someone is contacting LINK',`<p><strong>${esc(name)}</strong> (<a href="mailto:${esc(email)}">${esc(email)}</a>) wrote:</p><p style="white-space:pre-wrap;background:#e9efe6;padding:16px">${esc(message)}</p>`)});
  if(!a.ok)throw new Error(await a.text());
  await send({to:[{email,name}],subject:'LINK has received your message',
   htmlContent:layout('We have your message',`<p>Hi ${esc(name)},</p><p>LINK has received your contact and we will reply as soon as we can.</p><p style="color:#555">Your message:</p><p style="white-space:pre-wrap;background:#e9efe6;padding:16px">${esc(message)}</p>`)});
  res.status(200).json({ok:true});
 }catch(e){console.error(e);res.status(500).json({error:'We could not send your message. Please email office@getlinked.co.za.'})}
};
