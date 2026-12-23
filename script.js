'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
$('#year').textContent=new Date().getFullYear();
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=window.matchMedia('(hover:hover) and (pointer:fine)').matches;
const menu=$('#menuToggle'),nav=$('#navLinks');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
$$('.nav-link').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
$$('.filter-button').forEach(b=>b.addEventListener('click',()=>{const f=b.dataset.filter;$$('.filter-button').forEach(x=>{const on=x===b;x.classList.toggle('active',on);x.setAttribute('aria-pressed',String(on))});$$('.project-card').forEach(c=>c.classList.toggle('is-hidden',f!=='all'&&c.dataset.category!==f))}));
const overlay=$('#contact-overlay'),open=$('.contact-card .button-primary'),close=$('.overlay-close');
const show=()=>{overlay.classList.add('is-open');overlay.setAttribute('aria-hidden','false');close.focus()};
const hide=()=>{overlay.classList.remove('is-open');overlay.setAttribute('aria-hidden','true');open.focus()};
open.addEventListener('click',e=>{e.preventDefault();show()});close.addEventListener('click',hide);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&overlay.classList.contains('is-open'))hide()});
overlay.addEventListener('click',e=>{if(e.target===overlay)hide()});
if(!reduce&&window.gsap&&window.ScrollTrigger){gsap.registerPlugin(ScrollTrigger);
gsap.from('.hero-title',{y:70,opacity:0,duration:1.1,ease:'power4.out',delay:.12});
gsap.from('.hero-lead,.hero-actions,.hero-meta',{y:24,opacity:0,stagger:.12,duration:.8,ease:'power3.out',delay:.45});
gsap.utils.toArray('.section-heading,.project-card,.stack-card,.journey-item,.contact-card').forEach(el=>gsap.from(el,{y:48,opacity:0,duration:.85,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 86%',once:true}}));
gsap.to('.collab-strings path',{strokeDashoffset:0,stagger:.12,duration:1.5,ease:'power2.out',scrollTrigger:{trigger:'.contact-card',start:'top 80%'}});
}
const torch=$('.torch-layer');let frame=0,x=innerWidth/2,y=innerHeight/2;
if(fine&&!reduce){torch.classList.add('torch-active');document.addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;if(!frame)frame=requestAnimationFrame(()=>{torch.style.setProperty('--torch-x',x+'px');torch.style.setProperty('--torch-y',y+'px');frame=0})},{passive:true})}
else{torch.classList.add('torch-static');torch.addEventListener('click',e=>{torch.style.setProperty('--torch-x',e.clientX+'px');torch.style.setProperty('--torch-y',e.clientY+'px')})}
const sections=$$('main section[id]');if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){$$('.nav-link').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}}),{rootMargin:'-35% 0px -55% 0px'});sections.forEach(s=>io.observe(s))}
