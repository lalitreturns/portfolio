// Edit this array to manage your portfolio. Add actual video URLs and optional thumbnail paths.
const projects = [
 {title:'Motion Graphics',description:'Animation and visual storytelling',url:'',image:''},
 {title:'SaaS Animation',description:'Product and interface animation',url:'',image:''},
 {title:'Documentary Editing',description:'Narrative-driven visual editing',url:'',image:''}
];
const grid=document.querySelector('#projects');
projects.forEach((p,i)=>{const card=document.createElement('article');card.className='project';const thumb=document.createElement('div');thumb.className='thumb';if(p.image){const img=document.createElement('img');img.src=p.image;img.alt=p.title;thumb.append(img)}else{thumb.textContent=String(i+1).padStart(2,'0')}card.append(thumb);const h=document.createElement('h3');h.textContent=p.title;card.append(h);const d=document.createElement('p');d.textContent=p.description;card.append(d);if(p.url){const a=document.createElement('a');a.href=p.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Watch project ↗';card.append(a)}else{const s=document.createElement('small');s.textContent='Sample coming soon';card.append(s)}grid.append(card)});
