(()=>{"use strict";
const root=document.documentElement, theme=document.querySelector('[data-theme-toggle]'), icon=document.querySelector('[data-theme-icon]'), label=document.querySelector('[data-theme-label]');
let stored;try{stored=localStorage.getItem("taruni-theme")}catch{}
let current=root.dataset.theme||stored||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
function applyTheme(value,save){current=value==="dark"?"dark":"light";root.dataset.theme=current;if(theme){theme.setAttribute("aria-pressed",String(current==="dark"));theme.setAttribute("aria-label",current==="dark"?"Switch to light mode":"Switch to dark mode");}if(icon)icon.textContent=current==="dark"?"☀":"☾";if(label)label.textContent=current==="dark"?"Light":"Dark";if(save){try{localStorage.setItem("taruni-theme",current)}catch{}}}
applyTheme(current,false);theme?.addEventListener("click",()=>applyTheme(current==="dark"?"light":"dark",true));
const navToggle=document.querySelector("[data-nav-toggle]"), nav=document.querySelector("[data-nav]");
function closeNav(){if(nav){nav.dataset.open="false";}navToggle?.setAttribute("aria-expanded","false");}
navToggle?.addEventListener("click",()=>{const open=navToggle.getAttribute("aria-expanded")!=="true";navToggle.setAttribute("aria-expanded",String(open));if(nav)nav.dataset.open=String(open)});
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeNav));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&navToggle?.getAttribute("aria-expanded")==="true"){closeNav();navToggle.focus()}});
const filters=[...document.querySelectorAll("[data-filter]")], cards=[...document.querySelectorAll("[data-category]")], announcer=document.querySelector("[data-filter-status]");
filters.forEach(button=>button.addEventListener("click",()=>{const filter=button.dataset.filter;filters.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));let count=0;cards.forEach(card=>{card.hidden=filter!=="all"&&card.dataset.category!==filter;if(!card.hidden)count++});if(announcer)announcer.textContent=count+" projects shown"}));
})();
