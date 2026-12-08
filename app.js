const pages = ['dashboard','matches','overunder','history','membership','settings'];
const titles = {dashboard:'Dashboard',matches:'Matches signals',overunder:'Over / Under',history:'Signal history',membership:'Membership',settings:'Settings'};
const toast = document.getElementById('toast');
let toastTimer;
function showToast(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),3200)}
function go(page){if(!pages.includes(page))return;pages.forEach(name=>{document.getElementById(`page-${name}`).classList.toggle('active-page',name===page)});document.querySelectorAll('.nav-item').forEach(btn=>btn.classList.toggle('active',btn.dataset.page===page));document.getElementById('crumb').textContent=titles[page];document.getElementById('sidebar').classList.remove('open');window.location.hash=page}
document.querySelectorAll('[data-page]').forEach(btn=>btn.addEventListener('click',()=>go(btn.dataset.page)));
document.querySelectorAll('[data-go]').forEach(btn=>btn.addEventListener('click',()=>go(btn.dataset.go)));
document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));
document.querySelector('.notice-close').addEventListener('click',()=>document.querySelector('.notice').remove());
document.getElementById('notifyPro').addEventListener('click',()=>showToast('Launch list coming soon — payments are not active yet.'));
const date = new Date();document.getElementById('today').textContent=date.toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'});
const initial=location.hash.replace('#','');if(pages.includes(initial))go(initial);
