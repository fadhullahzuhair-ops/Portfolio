(()=>{
const root=document.getElementById('seo-demo')
let days=28,metric=0,view=0,group=0,point=27,ran=false
const t=(a,b)=>document.documentElement.lang==='ms'?b:a
const names=['/aesthetics/','/weight-loss/','/mens-health/','/locations/bangi/']
const data=names.map((_,j)=>Array.from({length:28},(_,i)=>{
 const impressions=j===3?0:j===2&&i<23?0:Math.round((74+4*i+27*Math.sin(i*1.3+j)+16*Math.cos(i*.7+j))*(1-j*.22))
 const clicks=Math.round(impressions*(.037+.015*Math.cos(i+j)+i*.0006))
 return [clicks,impressions,impressions?100*clicks/impressions:0]
}))
const num=(v,k)=>k===2?v.toFixed(1)+'%':v.toLocaleString('en-US')
const total=rows=>{const c=rows.reduce((a,r)=>a+r[0],0),n=rows.reduce((a,r)=>a+r[1],0);return [c,n,n?100*c/n:0]}
const button=(type,i,v,label)=>'<button type="button" data-'+type+'="'+i+'" aria-pressed="'+(i===v)+'">'+label+'</button>'
const date=i=>(i+1)+' Dec'
function render(){
 const labels=[t('Clicks','Klik'),t('Impressions','Paparan'),'CTR']
 const series=Array.from({length:28},(_,i)=>total(data.filter((_,j)=>!group||group===j+1).map(a=>a[i]))).slice(-days)
 const sums=total(series),max=Math.max(1,...series.map(a=>a[metric]))
 const coords=series.map((a,i)=>[12+i*776/(days-1),158-143*a[metric]/max])
 const path='M'+coords.map(a=>a.join(',')).join(' L')
 const chart=days===7?[0,1,2,3,4,5,6]:[0,6,13,20,27]
 const rows=data.map((a,j)=>[names[j],...total(a.slice(-days)),j===3?t('Indexed only','Diindeks sahaja'):j===2?t('First impression','Paparan pertama'):t('Visible','Ada paparan')]).filter((_,j)=>!group||group===j+1)
 root.innerHTML='<div class="sd-top"><div><b>GaaS Core</b> <small> / drfadh.com</small></div><strong>'+t('DEMO · SAMPLE DATA','DEMO · DATA CONTOH')+'</strong></div>'+
 '<div class="sd-bar"><div class="sd-tabs">'+[t('Search performance','Prestasi carian'),t('Site audit','Audit laman')].map((l,i)=>button('sdview',i,view,l)).join('')+'</div>'+
 (!view?'<div class="sd-tabs">'+[7,28].map(n=>button('days',n,days,n+t(' days',' hari'))).join('')+'</div>':'')+'</div>'+
 (!view?'<div class="sd-bar"><small>Google Search · Malaysia · '+t('Mobile','Telefon')+'</small><select aria-label="'+t('Filter by page','Tapis halaman')+'">'+[t('All pages','Semua halaman'),...names].map((n,i)=>'<option value="'+i+'" '+(i===group?'selected':'')+'>'+n+'</option>').join('')+'</select></div>'+
 '<div class="sd-stats">'+labels.map((l,i)=>button('metric',i,metric,l+'<b>'+(i===2&&!sums[1]?'—':num(sums[i],i))+'</b>')).join('')+'</div>'+
 '<div class="sd-read" aria-live="polite"></div><div class="sd-plot"><svg viewBox="0 0 800 170" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="sd-fill" x2="0" y2="1"><stop stop-color="#8e72ff" stop-opacity=".62"/><stop offset="1" stop-color="#423aca" stop-opacity=".03"/></linearGradient></defs>'+
 [15,51,87,123,158].map(y=>'<path d="M12 '+y+'H788" stroke="#ffffff1c"/>').join('')+
 '<path d="'+path+' L788 163H12Z" fill="url(#sd-fill)"/><path d="'+path+'" fill="none" stroke="#ac9aff" stroke-width="3" vector-effect="non-scaling-stroke"/><circle r="5" fill="#fff"/></svg><input type="range" aria-label="'+t('Explore by day','Pilih hari')+'" min="'+(28-days)+'" max="27" value="'+point+'"></div>'+
 '<div class="sd-dates">'+chart.map(i=>'<span>'+date(28-days+i)+'</span>').join('')+'</div>'+
 '<div class="sd-bar"><b>'+t('Pages','Halaman')+'</b><button data-export>↓ '+t('Export CSV','Eksport CSV')+'</button></div><div class="sd-table">'+rows.map(r=>'<div><b>'+r[0]+'</b><span>'+r[4]+'</span><small>'+r[1]+' '+labels[0]+' · '+num(r[2],1)+' '+labels[1]+' · '+(r[2]?num(r[3],2):'—')+' CTR</small></div>').join('')+'</div>':
 '<p>'+t('Run a simulated audit of four sample pages. Core averages three checks for search, answer formatting and source clarity. These scores do not measure Google rankings.','Cuba simulasi audit empat halaman contoh. Core ialah purata tiga semakan untuk carian, format jawapan dan kejelasan sumber. Skor ini tidak mengukur kedudukan Google.')+'</p><button data-run>'+ (ran?t('Reset demo','Tetapkan semula'):t('▶ Run demo audit','▶ Jalankan audit demo'))+'</button><div role="status">'+(ran?audit():'')+'</div>')
 if(view)return
 const slider=root.querySelector('input')
 function update(){
 point=+slider.value
 const i=point-28+days
 const dot=root.querySelector('circle')
 dot.setAttribute('cx',coords[i][0]);dot.setAttribute('cy',coords[i][1])
 root.querySelector('.sd-read').textContent=date(point)+' · '+labels[metric]+'  '+(metric===2&&!series[i][1]?'—':num(series[i][metric],metric))
 }
 slider.oninput=update;update()
 root.querySelector('select').onchange=e=>{group=+e.target.value;render();root.querySelector('select').focus()}
 root.querySelector('[data-export]').onclick=()=>{
 const csv=[['Demo URL',...labels,'Status'],...rows.map(r=>[r[0],r[1],r[2],(r[2]?num(r[3],2):'—'),r[4]])].map(r=>r.join(',')).join('\r\n')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='GaaS-demo-'+days+'d.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)
 }
}
function audit(){
 const checks=[[1,1,1,0],[1,0,1,0],[1,1,1,1]]
 const scores=checks.map(a=>a.reduce((x,y)=>x+y)*25)
 return '<div class="sd-audit">'+['Core','SEO','AEO','GEO'].map((l,i)=>'<div>'+l+'<b>'+[scores.reduce((a,b)=>a+b)/3,...scores][i]+'/100</b></div>').join('')+'</div><div class="sd-table">'+[t('Page title','Tajuk halaman'),t('Direct FAQ answer','Jawapan langsung FAQ'),t('Source attribution','Rujukan sumber')].map((l,i)=>'<div><b>'+l+'</b><span>'+scores[i]/25+'/4</span><small>'+ (checks[i].includes(0)?t('Review ','Semak ')+names.filter((_,j)=>!checks[i][j]).join(' · '):t('All pages passed','Semua halaman lulus'))+'</small></div>').join('')+'</div>'
}
root.onclick=e=>{
 const b=e.target.closest('button');if(!b||b.hasAttribute('data-export'))return
 const k=Object.keys(b.dataset)[0],v=+b.dataset[k]
 if(k==='days'){days=v;point=27}
 if(k==='sdview')view=v
 if(k==='metric')metric=v
 if(k==='run')ran=!ran
 render();root.querySelector('[data-'+k+'="'+b.dataset[k]+'"]').focus({preventScroll:true})
}
document.querySelector('#langToggle').addEventListener('click',render)
render()
})()
