
document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.getElementById('menuToggle'),nav=document.getElementById('mainNav');
 if(toggle&&nav)toggle.addEventListener('click',()=>nav.classList.toggle('open'));
 const current=location.pathname.split('/').pop()||'index.html';
 document.querySelectorAll('#mainNav a').forEach(a=>{if(a.getAttribute('href')===current)a.classList.add('active');});
 const form=document.getElementById('contactForm');
 if(form)form.addEventListener('submit',e=>{
  e.preventDefault();
  const recipient=''; // Add a verified DMC contact email before publication.
  const data=new FormData(form),name=data.get('name'),email=data.get('email'),subject=data.get('subject'),message=data.get('message');
  if(!recipient){document.getElementById('formStatus').textContent='Contact email is not configured yet. Please add a verified DMC email in assets/js/site.js.';return;}
  const body=encodeURIComponent(`Name: ${name}\\nEmail: ${email}\\n\\n${message}`);
  location.href=`mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${body}`;
 });
});
