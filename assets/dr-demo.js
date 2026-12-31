(()=>{
const el=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],tabs=all('[data-tab]'),topics=all('[data-topic]'),pick=all('.lab select'),ms=()=>document.documentElement.lang==='ms'
const notes=[['Explore skin concerns and questions about available services.','Terokai isu kulit dan soalan tentang perkhidmatan yang tersedia.'],['Review programme details and ask about follow-up visits.','Semak butiran program dan tanya tentang lawatan susulan.'],['Browse common concerns and prepare for a private consultation.','Lihat isu lazim dan bersedia untuk konsultasi peribadi.']]
function show(n){
 tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===n))
 all('[data-view]').forEach((p,i)=>p.hidden=i!==n)
}
tabs.forEach((b,i)=>b.onclick=()=>show(i))
function draw(){
 pick.forEach((s,i)=>{
 const k=+s.value
 for(const option of s.options)option.textContent=topics[option.value].querySelector(ms()?'.lang-bm':'.lang-en').textContent
 s.nextElementSibling.textContent=notes[k][+ms()]
 })
 el('#done').hidden=el('.lab textarea').hidden=true
}
pick.forEach((s,i)=>{
 topics.forEach((t,j)=>s.add(new Option('',j)));s.value=i
 s.onchange=()=>{if(pick[1-i].value===s.value)pick[1-i].value=(+s.value+1)%3;draw()}
})
topics.forEach((t,i)=>t.onclick=()=>{pick[0].value=i;pick[0].onchange();show(1);pick[0].focus()})
el('#findTopic').oninput=e=>{
 topics.forEach(t=>t.hidden=!e.target.value.trim().toLowerCase().split(/\s+/).every(w=>t.textContent.toLowerCase().includes(w)))
 el('#empty').hidden=topics.some(t=>!t.hidden)
}
el('.next').onclick=()=>{show(2);el('.checks input').focus()}
el('.checks').onchange=()=>{el('.copy').disabled=!el('.checks :checked');draw()}
el('.copy').onclick=async()=>{
 const t=all('.checks :checked').map(e=>e.parentNode.innerText.trim()).join('\n')
 try{await navigator.clipboard.writeText(t);el('#done').hidden=false}catch{let a=el('.lab textarea');a.value=t;a.hidden=false;a.select()}
}
el('#langToggle').addEventListener('click',draw);draw()
})()
