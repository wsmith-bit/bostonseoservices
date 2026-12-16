(() => {
 // Boston booking window, inclusive through Dec 31 (EST).
 const bonusStart=Date.parse('2026-12-16T00:00:00-05:00');
 const bonusEnd=Date.parse('2027-01-01T00:00:00-05:00');
 function showBonus(){
  const now=Date.now();
  document.querySelectorAll('.year-bonus').forEach(el=>{el.hidden=now<bonusStart||now>=bonusEnd});
 }
 showBonus();
 window.addEventListener('pageshow',showBonus);
 document.addEventListener('visibilitychange',showBonus);
 const left=bonusEnd-Date.now();
 if(left>0&&left<2147483647)setTimeout(showBonus,left+100);
 const id='G-2GM3YCMY5P';
 const offer=document.body.classList.contains('b497-page');
 const layer=window.dataLayer=window.dataLayer||[];
 function track(){layer.push(arguments)}
 if(!window.gtag && !document.querySelector('script[src*="googletagmanager.com/gtag/js"]') && !window.google_tag_manager){
  const tag=document.createElement('script');
  tag.async=true;
  tag.src='https://www.googletagmanager.com/gtag/js?id='+id;
  window.gtag=track;
  track('js',new Date());
  track('config',id,{send_page_view:true});
  document.head.append(tag);
 }
 const measure=(name,placement)=>(window.gtag||track)('event',name,{send_to:id,offer_id:'two_page_497',placement,transport_type:'beacon'});
 if(offer)measure('offer_view','landing');
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[data-b497]');
  if(!a)return;
  const slot=a.dataset.b497;
  if(slot==='reviews'||slot==='form_link'||slot==='approved')return measure('offer_'+slot+'_click',slot);
  if(slot==='checkout')return (window.gtag||track)('event','begin_checkout',{send_to:id,currency:'USD',value:497,items:[{item_id:'two_page_497',item_name:'SEO and AI visibility review with edits',price:497,quantity:1}],transport_type:'beacon'});
  measure(['email','calendar','phone','request'].includes(slot)?'offer_'+slot+'_click':'offer_click',slot);
 });
const dock=document.querySelector('.dock');
 const approved=document.getElementById('approved');
 const reveal=()=>{if(approved&&location.hash==='#approved'){approved.open=true;approved.scrollIntoView({block:'center'});}};
 reveal();window.addEventListener('hashchange',reveal);
 if(dock){
  const card=document.querySelector('.card'),req=document.getElementById('request');
  const inlineRequests=Array.from(document.querySelectorAll('main a.btn[href="#request"]'));
  function toggle(){
   const pos=req.getBoundingClientRect();
   dock.hidden=card.getBoundingClientRect().bottom>0||(pos.top<innerHeight&&pos.bottom>0)||inlineRequests.some(link=>{
    const rect=link.getBoundingClientRect();
    return rect.height>0 && rect.bottom>0 && rect.top<innerHeight;
   });
  }
  toggle();window.addEventListener('scroll',toggle,{passive:true});window.addEventListener('resize',toggle);
  document.querySelectorAll('.menu a').forEach(a=>a.addEventListener('click',()=>a.closest('details').open=false));
 }
 const frame=document.querySelector('.inquiry iframe');
 if(frame&&'IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){measure('offer_form_view',offer?'landing':'home');io.disconnect()}},{threshold:0.1});io.observe(frame);
 }
 
 // Use the same GA browser and session identifiers only when analytics is available.
 const checkout=document.querySelector('a[data-b497="checkout"]');
 function connectSession(){
  if(!window.gtag || navigator.globalPrivacyControl===true || navigator.doNotTrack==='1')return;
  window.gtag('get',id,'client_id',client=>{
   const cid=/^(\d{1,12})\.(\d{9,11})$/.exec(String(client||''));
   if(!cid)return;
   window.gtag('get',id,'session_id',sid=>{
    if(!/^\d{9,11}$/.test(String(sid)))return;
    const code=['b497',cid[1],cid[2],sid].join('_');
    if(checkout){
      const url=new URL(checkout.href);
      url.searchParams.set('client_reference_id',code);
      checkout.href=url.href;
    }
    if(frame && !frame.hasAttribute('src')){
      const target=new URL(frame.dataset.form);
      target.searchParams.set('entry.1600569188',code);
      frame.src=target.href;
    }
    const link=document.querySelector('a[data-b497="form_link"]');
    if(link){const full=new URL(link.href);full.searchParams.set('entry.1600569188',code);link.href=full.href;}
   });
  });
 }
 connectSession();
 if(frame)setTimeout(()=>{if(!frame.hasAttribute('src'))frame.src=frame.dataset.form},2800);
 window.addEventListener('pageshow',connectSession);
 setTimeout(connectSession,1000);
 if(checkout)checkout.addEventListener('pointerenter',connectSession);
})();