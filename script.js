const DATA_URL='assets/portfolio-data.json';
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function projectMarkup(p){const gallery=p.gallery||[];return `<section class="project-entry" id="${esc(p.id)}"><h3>${esc(p.title)}</h3><p class="project-meta"><i>${esc(p.eyebrow)}</i> · ${esc(p.category)} · portfolio pages ${esc(p.pages)}</p><p>${esc(p.summary)}</p><div class="contribution"><b>Contribution and work</b><ul>${p.highlights.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><p><b>Tools:</b> ${p.tools.map(esc).join(' · ')}</p>${gallery.length?`<div class="figure-grid">${gallery.map((im,i)=>`<figure><a href="${esc(im.src)}" target="_blank"><img loading="lazy" src="${esc(im.src)}" alt="${esc(p.title)} project image ${i+1}"></a><figcaption>${esc(p.title)} — image ${i+1}${im.page?`, portfolio page ${esc(im.page)}`:''}</figcaption></figure>`).join('')}</div>`:''}</section>`}
fetch(DATA_URL).then(r=>r.json()).then(data=>{
 const priority=['capstone','siemens','cfd-sst','irec'];
 const projects=data.projects;
 $('#projectArticles').innerHTML=projects.filter(p=>priority.includes(p.id)).map(projectMarkup).join('');
 $('#otherArticles').innerHTML=projects.filter(p=>!priority.includes(p.id)).map(projectMarkup).join('');
 $('#certList').innerHTML=`<ul>${data.certificationNames.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
}).catch(()=>{$('#projectArticles').textContent='Project content could not be loaded.'});
fetch('assets/cfd/manifest.json').then(r=>r.json()).then(figures=>{
 const target=$('#cfd-sst');if(!target)return;
 const groups=[
  {name:'SST turbulence-model results (PDF pages 22–30)',items:figures.filter(x=>x.page>=22&&x.page<=30)},
  {name:'K-Omega model results (PDF pages 32–40)',items:figures.filter(x=>x.page>=32&&x.page<=40)},
  {name:'Standard K-Epsilon results (PDF pages 42–51)',items:figures.filter(x=>x.page>=42&&x.page<=51)},
  {name:'Transient stall simulation (PDF pages 55–60)',items:figures.filter(x=>x.page>=55&&x.page<=60)},
  {name:'Geometry, setup, meshing and remaining report figures',items:figures.filter(x=>!(x.page>=22&&x.page<=30)&&!(x.page>=32&&x.page<=40)&&!(x.page>=42&&x.page<=51)&&!(x.page>=55&&x.page<=60))}
 ];
 const wrap=document.createElement('div');wrap.className='report-gallery';wrap.innerHTML='<h4>Figures and visual material from the complete 70-page report</h4><p>All 81 embedded report images are reproduced below and grouped by the report section in which they appear. The SST results are the section personally attributed to Ketan; the other groups document the wider team study.</p>'+groups.map(g=>`<details ${g.name.startsWith('SST')?'open':''}><summary>${g.name} (${g.items.length} figures)</summary><div class="figure-grid">${g.items.map(f=>`<figure><a href="${f.src}" target="_blank"><img loading="lazy" src="${f.src}" alt="${f.caption}"></a><figcaption>${f.caption} <small>PDF page ${f.page}</small></figcaption></figure>`).join('')}</div></details>`).join('');
 target.appendChild(wrap);
});
$('#themeToggle').addEventListener('click',()=>document.body.classList.toggle('dark'));
