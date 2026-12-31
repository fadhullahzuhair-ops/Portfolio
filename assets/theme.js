(()=>{
const html=document.documentElement
let mode='dark'
try{mode=localStorage.getItem('fz-theme')==='light'?'light':'dark'}catch{}
function apply(){
 html.dataset.theme=mode
 document.querySelector('meta[name="theme-color"]')?.setAttribute('content',mode==='light'?'#fffaf6':'#08091c')
 const b=document.getElementById('appearance')
 if(!b)return
 b.title=html.lang==='ms'?(mode==='dark'?'Tukar ke mod cerah':'Tukar ke mod gelap'):(mode==='dark'?'Switch to light mode':'Switch to dark mode')
 b.setAttribute('aria-label',b.title)
}
apply()
document.addEventListener('DOMContentLoaded',()=>{
 const b=document.getElementById('appearance')
 b.onclick=()=>{mode=mode==='dark'?'light':'dark';apply();try{localStorage.setItem('fz-theme',mode)}catch{}}
 new MutationObserver(apply).observe(html,{attributes:true,attributeFilter:['lang']})
 apply()
})
window.addEventListener('pageshow',()=>{try{mode=localStorage.getItem('fz-theme')||mode}catch{}apply()})
window.addEventListener('storage',e=>{if(e.key==='fz-theme'){mode=e.newValue==='light'?'light':'dark';apply()}})
})()
