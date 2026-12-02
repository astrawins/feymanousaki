document.documentElement.classList.add('js-ready');
const I18N={el:{ckText:'Ο ιστότοπος λειτουργεί μόνο με τα απολύτως απαραίτητα. Προαιρετικά cookies στατιστικών ενεργοποιούνται μόνο με τη συγκατάθεσή σας.',ckMore:'Απόρρητο',ckNo:'Μόνο τα απαραίτητα',ckYes:'Αποδοχή όλων',ckLabel:'Επιλογές cookies',menu:'Μενού +',close:'Κλείσιμο −',send:'Αποστολή μηνύματος ↗',prepare:'Προετοιμασία μηνύματος ↗',sending:'Αποστολή…',name:'Ονοματεπώνυμο',phone:'Τηλέφωνο',none:'Δεν συμπληρώθηκε',subject:'Αίτημα επικοινωνίας: ',prepared:'Το μήνυμά σας ετοιμάστηκε, αλλά δεν έχει σταλεί. Πατήστε «Άνοιγμα email» για να το ελέγξετε και να το στείλετε από την εφαρμογή email σας.',success:'Το μήνυμά σας στάλθηκε επιτυχώς. Ευχαριστούμε για την επικοινωνία.',error:'Η αποστολή δεν επιβεβαιώθηκε. Τα στοιχεία σας παραμένουν στη φόρμα. Μπορείτε να δοκιμάσετε ξανά ή να επικοινωνήσετε στο office@feymanousaki.gr.',copied:'Το email αντιγράφηκε.'},
en:{ckText:'This website runs on the strictly necessary only. Optional statistics cookies are activated only with your consent.',ckMore:'Privacy',ckNo:'Necessary only',ckYes:'Accept all',ckLabel:'Cookie choices',menu:'Menu +',close:'Close −',send:'Send message ↗',prepare:'Prepare message ↗',sending:'Sending…',name:'Full name',phone:'Phone',none:'Not provided',subject:'Contact request: ',prepared:'Your message is ready but has not been sent. Press “Open email” to review it and send it from your email application.',success:'Your message has been sent. Thank you for getting in touch.',error:'Sending could not be confirmed. Your details are still in the form. You can try again or write to office@feymanousaki.gr.',copied:'Email address copied.'},
it:{ckText:'Il sito funziona solo con lo stretto necessario. I cookie statistici facoltativi vengono attivati solo con il suo consenso.',ckMore:'Privacy',ckNo:'Solo necessari',ckYes:'Accetta tutti',ckLabel:'Scelte sui cookie',menu:'Menu +',close:'Chiudi −',send:'Invia messaggio ↗',prepare:'Prepara il messaggio ↗',sending:'Invio…',name:'Nome e cognome',phone:'Telefono',none:'Non indicato',subject:'Richiesta di contatto: ',prepared:'Il messaggio è pronto ma non è stato inviato. Premete «Apri email» per controllarlo e inviarlo dalla vostra applicazione email.',success:'Il messaggio è stato inviato. Grazie per averci contattato.',error:'L’invio non è stato confermato. I vostri dati restano nel modulo. Potete riprovare o scrivere a office@feymanousaki.gr.',copied:'Indirizzo email copiato.'}};
const L=I18N[document.documentElement.lang]||I18N.el;
const toggle=document.querySelector('.menu-toggle');
const navigation=document.querySelector('#main-nav');
function closeMenu(){navigation?.classList.remove('open');toggle?.setAttribute('aria-expanded','false');if(toggle)toggle.textContent=L.menu}
toggle?.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));navigation.classList.toggle('open',open);toggle.textContent=open?L.close:L.menu});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle?.getAttribute('aria-expanded')==='true'){closeMenu();toggle.focus()}});
navigation?.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}})},{threshold:.08});
document.querySelectorAll('.reveal').forEach(e=>observer.observe(e));
const contactForm=document.querySelector('#contact-form');
if(contactForm){
 const fields=document.querySelector('#form-fields');
 const submitButton=document.querySelector('#contact-submit');
 const formStatus=document.querySelector('#form-status');
 const preparedEmail=document.querySelector('#prepared-email');
 const endpoint=contactForm.dataset.formspreeEndpoint.trim();
 const connected=/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint);
 const idleLabel=connected?L.send:L.prepare;
 submitButton.textContent=idleLabel;
 const showStatus=(message,state)=>{formStatus.textContent=message;formStatus.dataset.state=state;formStatus.focus()};
 contactForm.addEventListener('input',()=>{preparedEmail.hidden=true;preparedEmail.href='mailto:office@feymanousaki.gr';formStatus.textContent='';delete formStatus.dataset.state});
 contactForm.addEventListener('submit',async event=>{
  event.preventDefault();
  if(!contactForm.reportValidity()||submitButton.disabled)return;
  const data=new FormData(contactForm);
  if(data.get('_gotcha'))return;
  preparedEmail.hidden=true;
  if(!connected){
   const body=L.name+': '+data.get('name')+'\n'+L.phone+': '+(data.get('phone')||L.none)+'\nEmail: '+data.get('email')+'\n\n'+data.get('message');
   preparedEmail.href='mailto:office@feymanousaki.gr?subject='+encodeURIComponent(L.subject+data.get('_subject'))+'&body='+encodeURIComponent(body);
   preparedEmail.hidden=false;
   showStatus(L.prepared,'prepared');
   return;
  }
  submitButton.disabled=true;fields.disabled=true;contactForm.setAttribute('aria-busy','true');submitButton.textContent=L.sending;formStatus.textContent='';
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),20000);
  try{
   const response=await fetch(endpoint,{method:'POST',body:data,headers:{Accept:'application/json'},signal:controller.signal});
   if(!response.ok)throw new Error('unconfirmed');
   contactForm.reset();
   showStatus(L.success,'success');
  }catch{
   showStatus(L.error,'error');
  }finally{
   clearTimeout(timeout);fields.disabled=false;submitButton.disabled=false;submitButton.textContent=idleLabel;contactForm.removeAttribute('aria-busy');
  }
 });
 fields.disabled=false;
}
document.querySelector('#copy-email')?.addEventListener('click',async()=>{const status=document.querySelector('#copy-status');try{await navigator.clipboard.writeText('office@feymanousaki.gr');status.textContent=L.copied}catch{status.textContent='Email: office@feymanousaki.gr'}});

// Oblique examination light: follows the pointer across the hero.
const hero=document.querySelector('.hero');
if(hero&&matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){let frame=0;hero.addEventListener('pointermove',e=>{if(frame)return;frame=requestAnimationFrame(()=>{const r=hero.getBoundingClientRect();hero.style.setProperty('--lx',(e.clientX-r.left)+'px');hero.style.setProperty('--ly',(e.clientY-r.top)+'px');frame=0})})}


// Cookie choice: stored locally, optional scripts must check window.cookieConsent==='all'.
(()=>{const KEY='cookie-consent';let saved=null;try{saved=localStorage.getItem(KEY)}catch{}
window.cookieConsent=saved;
const lang=document.documentElement.lang,prefix=lang==='en'||lang==='it'?'/'+lang:'';
let bar=null;
const close=()=>{if(bar){bar.remove();bar=null}};
const choose=v=>{try{localStorage.setItem(KEY,v)}catch{}window.cookieConsent=v;document.dispatchEvent(new CustomEvent('cookieconsent',{detail:v}));close()};
const open=()=>{if(bar)return;bar=document.createElement('section');bar.className='cookie-bar';bar.setAttribute('aria-label',L.ckLabel);
bar.innerHTML=`<p>${L.ckText} <a href="${prefix}/aporrito/#cookies">${L.ckMore}</a></p><div class="cookie-actions"><button type="button" data-v="necessary">${L.ckNo}</button><button type="button" data-v="all">${L.ckYes}</button></div>`;
bar.addEventListener('click',e=>{const b=e.target.closest('button[data-v]');if(b)choose(b.dataset.v)});document.body.append(bar)};
if(!saved)open();
document.querySelectorAll('.cookie-open').forEach(b=>b.addEventListener('click',open))})();
