'use strict';
document.documentElement.classList.add('js');
document.querySelectorAll('.no-js-info').forEach(node=>{node.hidden=true;});
const $=s=>document.querySelector(s);
function buildInquiryMailto(message){return 'mailto:musa@pomlilylabs.com?subject='+encodeURIComponent('Pomegranate × Lily project inquiry')+'&body='+encodeURIComponent(String(message).replace(/\r?\n/g,'\r\n'));}
const form=$('#brief-form'),brief=$('#brief'),status=$('#brief-status'),emailLink=$('#email-cta');
function prepareDraft(e){
  const message=brief.value.trim();
  if(!message||message.length>5000){if(e)e.preventDefault();status.textContent='Describe your project in 1–5,000 characters.';brief.focus();return false;}
  try{emailLink.href=buildInquiryMailto(message);status.textContent='Email draft requested for musa@pomlilylabs.com. Review it and press Send in your email app. This page has not sent an email. If no app opens, copy your message and use the address below.';return true;}
  catch{if(e)e.preventDefault();status.textContent='The draft could not be prepared. Your message is still here. Copy it and email musa@pomlilylabs.com directly.';return false;}
}
emailLink.addEventListener('click',prepareDraft);
form.addEventListener('submit',e=>{e.preventDefault();emailLink.click();});
brief.addEventListener('input',()=>{status.textContent='';try{emailLink.href=buildInquiryMailto(brief.value.trim())}catch{emailLink.href='mailto:musa@pomlilylabs.com'}});
let start=null;$('#stage').addEventListener('pointerdown',e=>{if(e.isPrimary&&!(e.target instanceof Element&&e.target.closest('.screen input,.screen textarea,.screen button')))start={x:e.clientX,y:e.clientY,id:e.pointerId}});window.addEventListener('pointerup',e=>{if(!start||e.pointerId!==start.id)return;const dx=e.clientX-start.x,dy=e.clientY-start.y;start=null;if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(dy)*1.3){const modes=[...document.querySelectorAll('[name="angle"]')],i=modes.findIndex(m=>m.checked);modes[(i+(dx<0?1:2))%3].checked=true}});window.addEventListener('pointercancel',()=>start=null);
function openContact(e){if(e)e.preventDefault();$('#nav-contact').checked=true;$('#contact').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});brief.focus({preventScroll:true});}
$('#contact-cta').addEventListener('click',openContact);
$('#project-cta').addEventListener('click',openContact);
 
/* Background-only spatial enhancement; existing application behavior stays above. */
(() => {
  if(!document.body||typeof document.createElement!=='function'||document.querySelector('.pom-spatial-bg'))return;
  const style=document.createElement('style');style.id='pom-spatial-style';style.textContent="body.pom-spatial{isolation:isolate;}body.pom-spatial>.site{position:relative;z-index:1;}.pom-spatial-bg{position:fixed;inset:0;z-index:0;overflow:hidden;contain:strict;pointer-events:none;user-select:none;perspective:1100px;background:linear-gradient(135deg,#d8d4cb,#bab5ad 55%,#898582);--px:0px;--py:0px;--depth:0px;--turn:-12deg;--shift:0px;}.pom-world{position:absolute;inset:-4%;transform-style:preserve-3d;transform:translate3d(var(--px),calc(var(--py) + var(--depth)),0);transition:transform 550ms ease-out;}.pom-vault{position:absolute;right:-10%;top:-17%;width:78vw;min-width:690px;height:125vh;min-height:850px;border-radius:48% 48% 7% 7%;background:linear-gradient(110deg,#eeeade,#aaa59b 30%,#f7f3e8 48%,#6b6664 75%,#d8d2c6);box-shadow:-23px 23px 60px #25232b40,inset 3px 0 5px #fff9;transform:translate3d(var(--shift),0,-125px) rotateY(-22deg) rotateZ(var(--turn));transition:transform 1000ms ease;}.pom-vault:before{content:'';position:absolute;inset:27px 37px 0;border-radius:inherit;background:linear-gradient(120deg,#323137,#625b5b 47%,#aaa197);box-shadow:inset 21px 12px 40px #100f137a,inset -2px 0 4px #fff7;}.pom-vault:after{content:'';position:absolute;inset:48px 62px 0;border-radius:inherit;background:radial-gradient(ellipse at 70% 15%,#eae2d0b0,transparent 58%),linear-gradient(135deg,#767072,#b6ac9e 63%,#c8bdaf);box-shadow:inset 12px 0 35p
