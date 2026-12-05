// ---------- EDIT YOUR CONTENT HERE ----------
const PACKAGES=[
 {id:'gf-seed',name:'Seed',price:1500,img:'gf-seed.jpg',inc:['Starter kit','1 workshop','Support for 1 month']},
 {id:'gf-grow',name:'Grow',price:4500,img:'gf-grow.jpg',inc:['Everything in Seed','3 workshops','On-site visit','Support for 3 months']},
 {id:'gf-thrive',name:'Thrive',price:9500,img:'gf-thrive.jpg',inc:['Everything in Grow','Full installation','Monthly check-ins','Support for 12 months']}];
const SERVICES=[
 {id:'sv-photo',name:'Photography',img:'sv-photo.jpg',opts:[['Portrait session',1200],['Event coverage (4h)',3500],['Product shoot',2800]]},
 {id:'sv-video',name:'Videography',img:'sv-video.jpg',opts:[['Promo reel',4500],['Event highlights',6000]]},
 {id:'sv-design',name:'Graphic design',img:'sv-design.jpg',opts:[['Logo',1800],['Brand pack',6500],['Poster / flyer',650]]}];
const PRODUCTS=[
 {id:'p-1',name:'Pieker product 1',brand:'Pieker',price:120,img:'pieker-1.jpg'},
 {id:'p-2',name:'Pieker product 2',brand:'Pieker',price:150,img:'pieker-2.jpg'},
 {id:'p-3',name:'Plaasjaap product 1',brand:'Plaasjaap',price:95,img:'plaasjaap-1.jpg'},
 {id:'p-4',name:'Plaasjaap product 2',brand:'Plaasjaap',price:110,img:'plaasjaap-2.jpg'},
 {id:'p-5',name:'Wolfbear product 1',brand:'Wolfbear',price:240,img:'wolfbear-1.jpg'},
 {id:'p-6',name:'Wolfbear product 2',brand:'Wolfbear',price:280,img:'wolfbear-2.jpg'}];
// Upload PDFs to /magazines and add a line here. Newest first.
const MAGAZINES=[
 {title:'Issue 1',date:'2026',cover:'mag-1.jpg',pdf:'/magazines/issue-1.pdf'}];
const TERMS=[
 {id:'general',name:'General',img:'t-general.jpg',text:'Add your general terms and conditions here.'},
 {id:'green-fever',name:'Project Green Fever',img:'t-gf.jpg',text:'Add the Project Green Fever terms here.'},
 {id:'services',name:'Services',img:'t-services.jpg',text:'Add the services terms here (bookings, cancellations, deposits).'},
 {id:'shop',name:'Shop',img:'t-shop.jpg',text:'Add the shop terms here (delivery, returns, payment).'},
 {id:'privacy',name:'Privacy',img:'t-privacy.jpg',text:'Add your privacy policy here.'}];
if(typeof module!=='undefined')module.exports={PACKAGES,SERVICES,PRODUCTS,MAGAZINES,TERMS};
