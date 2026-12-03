
(async function(){
 const selector=document.getElementById('languageSelect');
 const saved=localStorage.getItem('dmc-language')||'en';
 let dict={};
 try{const r=await fetch(new URL('translations.json',document.currentScript.src));dict=await r.json();}catch(e){console.warn('Translation dictionary unavailable',e);}
 function applyLanguage(lang){
  const chosen=dict[lang]?lang:'en';document.documentElement.lang=chosen;document.documentElement.dir=chosen==='ar'?'rtl':'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.getAttribute('data-i18n');if(dict[chosen]&&dict[chosen][key])el.textContent=dict[chosen][key];});
  if(selector)selector.value=chosen;localStorage.setItem('dmc-language',chosen);
 }
 if(selector){selector.addEventListener('change',()=>applyLanguage(selector.value));}
 applyLanguage(saved);
})();
