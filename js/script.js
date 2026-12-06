const toggle=document.querySelector('#billingToggle'),mLabel=document.querySelector('#monthlyLabel'),yLabel=document.querySelector('#yearlyLabel');
let annual=false,selectedPlan='Pro';
function billingUpdate(value){annual=value;toggle.setAttribute('aria-checked',String(annual));mLabel.classList.toggle('chosen',!annual);yLabel.classList.toggle('chosen',annual);document.querySelectorAll('.price strong[data-month]').forEach(p=>p.textContent=annual?p.dataset.year:p.dataset.month);document.querySelectorAll('.bill-note').forEach((n,i)=>n.textContent=i===0?'Free forever':annual?'Billed annually · save 20%':'Billed monthly');}
toggle.addEventListener('click',()=>billingUpdate(!annual));
toggle.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();billingUpdate(!annual)}});
const modal=document.querySelector('#modal'),copy=document.querySelector('#modalCopy'),planText=document.querySelector('#modalPlan'),priceText=document.querySelector('#modalPrice'),email=document.querySelector('#email');
function priceFor(plan){const card=[...document.querySelectorAll('.card')].find(c=>c.querySelector('h2')?.textContent===plan);const val=card?.querySelector('.price strong');return val?`$${val.textContent}/month${annual?' (annual billing)':''}`:'Contact sales';}
function openModal(plan){selectedPlan=plan;copy.textContent=plan==='Business'?'Thanks for exploring Business. This demo lets you preview a sales/contact flow.':plan==='Starter'?'Create your workspace with the Starter plan.':'Preview a 14-day Pro trial signup flow.';planText.textContent=plan;priceText.textContent=priceFor(plan);modal.classList.add('open');modal.setAttribute('aria-hidden','false');setTimeout(()=>email.focus(),100);}
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true')}
document.querySelectorAll('[data-plan]').forEach(b=>b.addEventListener('click',()=>openModal(b.dataset.plan)));
document.querySelector('[data-open="checkout"]').addEventListener('click',()=>openModal('Pro'));
document.querySelector('.close').addEventListener('click',closeModal);modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open'))closeModal()});
document.querySelector('#demoForm').addEventListener('submit',e=>{e.preventDefault();if(!email.checkValidity()){email.reportValidity();return;}closeModal();showToast(`Demo: ${selectedPlan} selected for ${email.value}. No information was sent.`);e.target.reset();});
document.querySelectorAll('.faq-items details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)document.querySelectorAll('.faq-items details').forEach(other=>{if(other!==d)other.open=false;});}));
const navmenu=document.querySelector('.menu');navmenu.addEventListener('click',()=>document.querySelector('.nav nav').classList.toggle('open'));document.querySelectorAll('.nav nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.nav nav').classList.remove('open')));
let toastTimer;function showToast(message){const t=document.querySelector('#toast');t.textContent=message;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),3000);}
