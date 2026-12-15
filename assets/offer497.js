(() => {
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
  track('config',id,{send_page_view:offer});
  document.head.append(tag);
 }
 const measure=(name,placement)=>(window.gtag||track)('event',name,{send_to:id,offer_id:'two_page_497',placement,transport_type:'beacon'});
 if(offer)measure('offer_view','landing');
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[data-b497]');
  if(!a)return;
  const slot=a.dataset.b497;
  if(slot==='checkout')return (window.gtag||track)('event','begin_checkout',{send_to:id,currency:'USD',value:497,items:[{item_id:'two_page_497',item_name:'SEO and AI visibility review with edits',price:497,quantity:1}],transport_type:'beacon'});
  measure(['email','calendar','phone','request'].includes(slot)?'offer_'+slot+'_click':'offer_click',slot);
 });
})();