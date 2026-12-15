const apartments=[9,10,11,12,14,15];
const mediaVersion=n=>n===15?'?v=20261215':'';
const apartmentDetails={
  9:{type:'2 ambientes',beds:'Somier doble + cucheta',description:'Un departamento de dos ambientes pequeño, con cocina integrada al comedor y dormitorio separado.',features:[['Dormitorio','Somier de dos plazas.'],['Comedor y cocina','Cucheta, mesa con cuatro sillas y heladera con freezer.'],['Baño','Ducha, lavatorio e inodoro con Bidematic.'],['Equipamiento propio','LED de 24 pulgadas.']]},
  10:{type:'Monoambiente con biombo',beds:'Somier doble + diván cama con carrito',description:'Monoambiente con cocina integrada y un biombo que separa el sector del somier doble.',features:[['Camas','Somier de dos plazas y diván cama con carrito.'],['Separación','El dormitorio se separa mediante un biombo.'],['Cocina y comedor','Heladera con freezer y mesa con cuatro sillas.'],['Equipamiento propio','TV de 32 pulgadas y ventilador de pie.']]},
  11:{type:'Monoambiente con división',beds:'Somier doble + cama individual',description:'Monoambiente con cocina integrada y sector de descanso separado por una pared de durlock.',features:[['Camas','Somier de dos plazas y cama de una plaza.'],['Separación','Pared divisoria de durlock.'],['Cocina y comedor','Heladera con freezer, microondas y mesa con tres sillas.'],['Equipamiento propio','Smart TV de 32 pulgadas.'],['Baño','Sin Bidematic.']]},
  12:{type:'Monoambiente con división',beds:'Cama doble + cama individual',description:'Cocina integrada y sector con cama doble separado por una pared de durlock.',features:[['Camas','Cama de dos plazas y cama individual.'],['Separación','Pared divisoria de durlock.'],['Cocina y comedor','Heladera con freezer, microondas y mesa con tres sillas.'],['Baño','Con bidé.'],['Equipamiento propio','LED de 32 pulgadas.']]},
  14:{type:'2 ambientes',beds:'Somier doble + diván cama',description:'Departamento de dos ambientes al que se ingresa por el dormitorio. Una pared lo separa de la cocina y el comedor.',features:[['Ingreso y dormitorio','Se ingresa por la habitación, que tiene somier de dos plazas.'],['Cocina y comedor','Diván cama, heladera con freezer y mesa con cuatro sillas.'],['Baño','Ducha, lavatorio e inodoro con Bidematic.'],['Equipamiento propio','TV de 32 pulgadas.']]},
  15:{type:'3 ambientes',beds:'Somier doble + cucheta + sillón cama',description:'El departamento más amplio de esta selección, con living comedor grande y dos habitaciones.',features:[['Habitación principal','Somier de dos plazas.'],['Segunda habitación','Habitación pequeña con cucheta.'],['Living y cocina','Sillón cama de una plaza, mesa y cocina integrada.'],['Baño','Con bañera.'],['Equipamiento propio','TV, ventiladores y dos estufas a gas natural.']]}
};
const phone='5492254423408';
const waLink=message=>`https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
document.querySelectorAll('[data-whatsapp]').forEach(a=>{a.href=waLink(a.dataset.whatsapp);a.target='_blank';a.rel='noopener noreferrer'});
document.querySelector('#year').textContent=new Date().getFullYear();
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#navigation');
menu.addEventListener('click',()=>{const expanded=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!expanded));menu.setAttribute('aria-label',expanded?'Abrir menú':'Cerrar menú');nav.classList.toggle('is-open',!expanded)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('is-open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menú')}));
const grid=document.querySelector('#apartment-grid');
const dialog=document.querySelector('#department-dialog'),video=document.querySelector('#dialog-video');
let current=9;
grid.addEventListener('click',e=>{const button=e.target.closest('[data-open]');if(!button)return;if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();current=Number(button.dataset.open);const detail=apartmentDetails[current];document.querySelector('#dialog-title').textContent=`Departamento ${current}`;document.querySelector('#dialog-description').textContent=detail.description;document.querySelector('#dialog-features').innerHTML=detail.features.map(([label,value])=>`<div><dt>${label}</dt><dd>${value}</dd></div>`).join('');video.poster=`assets/depto-${current}-1.jpg${mediaVersion(current)}`;video.src=`assets/depto-${current}.mp4${mediaVersion(current)}`;dialog.showModal();video.play().catch(()=>{})});
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
dialog.addEventListener('close',()=>{video.pause();video.removeAttribute('src');video.load()});
document.querySelector('#dialog-consult').addEventListener('click',()=>{document.querySelector('#department-select').value=String(current);dialog.close()});
const form=document.querySelector('#consult-form'),error=document.querySelector('#form-error');
const today=new Date();const localToday=`${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
form.elements.desde.min=localToday;form.elements.hasta.min=localToday;
form.elements.desde.addEventListener('change',()=>{form.elements.hasta.min=form.elements.desde.value||localToday;error.textContent=''});
form.addEventListener('submit',e=>{e.preventDefault();error.textContent='';const data=new FormData(form);if(data.get('desde')&&data.get('hasta')&&data.get('hasta')<=data.get('desde')){error.textContent='La fecha de finalización debe ser posterior a la de inicio.';form.elements.hasta.focus();return}const formatDate=s=>s?s.split('-').reverse().join('/'):'A coordinar';const message=`Hola Marta, soy ${String(data.get('nombre')).trim()}. Quisiera consultar por un departamento en alquiler en Il Vero Napoli.\n\nDesde: ${formatDate(data.get('desde'))}\nHasta: ${formatDate(data.get('hasta'))}\nPersonas: ${data.get('personas')}\nDepartamento: ${data.get('departamento')}${data.get('mensaje')?'\n\n'+String(data.get('mensaje')).trim():''}\n\n¿Podrías confirmarme disponibilidad, capacidad y tarifa?`;window.open(waLink(message),'_blank','noopener,noreferrer')});


