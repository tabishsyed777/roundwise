(() => {
 const previews = new Set(['previews/AI-Engineer-Preview.pdf?v=2', 'previews/Backend-Engineer-Preview.pdf?v=2', 'previews/Data-Engineer-Preview.pdf?v=2', 'previews/Data-Scientist-Preview.pdf?v=2', 'previews/DevOps-Engineer-Preview.pdf?v=2', 'previews/Frontend-Engineer-Preview.pdf?v=2', 'previews/Full-Stack-Engineer-Preview.pdf?v=2', 'previews/Machine-Learning-Engineer-Preview.pdf?v=2', 'previews/QA-Automation-Engineer-Preview.pdf?v=2', 'previews/Software-Development-Engineer-Preview.pdf?v=2'].map(path => new URL(path,location.href).href));
 const modal = document.createElement('dialog');
 modal.className='reader';
 modal.setAttribute('aria-label','Free book preview');
 modal.innerHTML='<div class="reader-top"><strong></strong><a download>Download preview</a><button aria-label="Close preview">×</button></div><div class="reader-paper" tabindex="0"><p role="status">Opening preview…</p><canvas aria-label="Preview page"></canvas></div><div class="reader-offer" hidden><div><b>Continue with the full book · $5 USD</b><br><span></span></div><a hidden class="btn btn-ink btn-sm">Buy for $5</a></div><div class="reader-bottom"><button aria-label="Previous page">←</button><label>Page <select aria-label="Go to page">'+Array.from({length:20},(_,i)=>'<option>'+(i+1)+'</option>').join('')+'</select> of 20</label><button aria-label="Next page">→</button></div>';
 document.body.append(modal);
 const get=s=>modal.querySelector(s), paper=get('.reader-paper'),canvas=get('canvas'),select=get('select'),offer=get('.reader-offer'),msg=get('p');
 let pdf,job,render,revision=0;
 const prev=get('.reader-bottom button'),next=get('.reader-bottom button:last-child');
 async function show(n){
   if(!pdf||n<1||n>20)return;
   const id=++revision;
   render?.cancel();select.value=n;prev.disabled=n===1;next.disabled=n===20;
   offer.hidden=n!==20;paper.scrollTop=0;canvas.hidden=true;msg.hidden=false;msg.textContent='Loading page '+n+'…';
   try{
    const page=await pdf.getPage(n);if(id!==revision)return;
    const vp=page.getViewport({scale:2.25});canvas.width=vp.width;canvas.height=vp.height;
    render=page.render({canvasContext:canvas.getContext('2d'),viewport:vp});
    await render.promise;if(id!==revision)return;
    msg.hidden=true;canvas.hidden=false;canvas.setAttribute('aria-label','Page '+n+' of 20. Download the PDF for selectable text and fillable fields.');
   }catch(e){if(id===revision)msg.textContent='Unable to display this page. Download the preview above to read it.'}
 }
 get('button').onclick=()=>modal.close();
 modal.onclose=()=>{revision++;render?.cancel();job?.destroy();pdf=null;canvas.width=1;};
 prev.onclick=()=>show(+select.value-1);next.onclick=()=>show(+select.value+1);select.onchange=()=>show(+select.value);
 modal.onkeydown=e=>{if(e.target===select)return;if(e.key==='ArrowRight')next.click();if(e.key==='ArrowLeft')prev.click()};
 document.addEventListener('click',async e=>{
   const a=e.target.closest('a[href*="-Preview.pdf"]:not([download])');
   if(!a||a.origin!==location.origin||e.ctrlKey||e.metaKey||e.shiftKey||location.protocol==='file:')return;
   e.preventDefault();
   if(!previews.has(a.href))return;
   const title=decodeURIComponent(new URL(a.href).pathname.split('/').pop()).replace('-Preview.pdf','').replace('Full-Stack','Full_Stack').replaceAll('-',' ').replace('_','-');
   get('strong').textContent=title;get('.reader-top a').href=a.href;
   offer.hidden=true;const pay=window.roundwiseCheckout?.(title);get('.reader-offer a').removeAttribute('href');get('.reader-offer a').hidden=!pay;
   if(pay)get('.reader-offer a').href=pay;
   get('.reader-offer span').textContent='100 pages · '+(pay?'Pay with Dodo Payments':'Dodo Payments checkout coming soon');
   canvas.hidden=true;msg.hidden=false;msg.textContent='Opening preview…';prev.disabled=next.disabled=select.disabled=true;select.value=1;
   modal.showModal();const id=++revision;
   try{
    const lib=await import('./lib/pdf.min.mjs?v=6');if(id!==revision)return;
    lib.GlobalWorkerOptions.workerSrc=new URL('lib/pdf.worker.min.mjs?v=6',document.baseURI).href;
    job=lib.getDocument({url:a.href,isEvalSupported:false,enableXfa:false,useWasm:false});const doc=await job.promise;
    if(id!==revision)return;if(doc.numPages!==20)throw Error('Unexpected page count');
    pdf=doc;select.disabled=false;show(1);
   }catch(err){if(id===revision)msg.textContent='Download the free PDF above to read these 20 pages. The full book is $5 USD. Checkout coming soon.'}
 });
})();

