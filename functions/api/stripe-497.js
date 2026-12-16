const utf8 = new TextEncoder();
const link = 'plink_1Un5GWLvHuP9UGTbVQtO9M8l';
const empty = status => new Response(null,{status,headers:{'Cache-Control':'no-store'}});
async function authentic(raw, header, secret) {
  const parts = header.split(',').map(s=>s.trim());
  const stamp = parts.find(s=>s.startsWith('t='))?.slice(2);
  if (!/^\d{10}$/.test(stamp||'') || Math.abs(Date.now()/1000-Number(stamp))>300) return false;
  const key=await crypto.subtle.importKey('raw',utf8.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['verify']);
  for (const entry of parts.filter(s=>/^v1=[a-f0-9]{64}$/.test(s))) {
    const bytes=Uint8Array.from(entry.slice(3).match(/../g),x=>parseInt(x,16));
    if (await crypto.subtle.verify('HMAC',key,bytes,utf8.encode(stamp+'.'+raw))) return true;
  }
  return false;
}
export async function onRequest({request,env}) {
  if (request.method!=='POST') return empty(405);
  if (!env.STRIPE_497_SECRET || !env.GA4_MP_SECRET) return empty(503);
  const hdr=request.headers.get('stripe-signature');
  if (!hdr || Number(request.headers.get('content-length'))>500000) return empty(400);
  const raw=await request.text();
  if (raw.length>500000 || !(await authentic(raw,hdr,env.STRIPE_497_SECRET))) return empty(400);
  let event;
  try {event=JSON.parse(raw)} catch {return empty(400)}
  const s=event?.data?.object;
  if (!event?.livemode || !['checkout.session.completed','checkout.session.async_payment_succeeded'].includes(event.type)
      || s?.object!=='checkout.session' || s.mode!=='payment' || !s.livemode || s.payment_link!==link
      || s.payment_status!=='paid' || s.currency!=='usd' || s.amount_total!==49700 || !/^cs_live_[A-Za-z0-9]+$/.test(s.id)) return empty(204);
  const ref=/^b497_(\d{1,12})_(\d{9,11})_(\d{9,11})$/.exec(s.client_reference_id||'');
  if (!ref) return empty(204);
  const hash = await crypto.subtle.digest('SHA-256',utf8.encode(s.id));
  const tx='b497-'+Array.from(new Uint8Array(hash).slice(0,16),x=>x.toString(16).padStart(2,'0')).join('');
  const payload={client_id:ref[1]+'.'+ref[2],events:[{name:'purchase',params:{
    session_id:Number(ref[3]),engagement_time_msec:1,transaction_id:tx,value:497,currency:'USD',
    items:[{item_id:'two_page_497',item_name:'SEO and AI visibility review with edits',price:497,quantity:1}]
  }}]};
  try{
    const resp=await fetch('https://www.google-analytics.com/mp/collect?measurement_id=G-2GM3YCMY5P&api_secret='+encodeURIComponent(env.GA4_MP_SECRET),{
      method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)
    });
    return empty(resp.ok?204:502);
  }catch{return empty(502)}
}