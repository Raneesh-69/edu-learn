document.addEventListener('DOMContentLoaded',()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
let favs=load('favs',[]),mine=load('mine',{}),timer;
const add=(h,p=document.body)=>{p.insertAdjacentHTML('beforeend',h);return p.lastElementChild};
const bar=add('<div id="progress"></div>'),note=add('<div id="toast" role="status"></div>'),box=add('<dialog></dialog>');
window.toast=m=>{note.textContent=m;note.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>note.classList.remove('show'),2600)};
let busy;addEventListener('scroll',()=>{if(busy)return;busy=requestAnimationFrame(()=>{bar.style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight||1)})`;busy=0})},{passive:true});
// header buttons
const ham=$('#hamburger');
if(ham){ham.insertAdjacentHTML('beforebegin','<div class="tools"><button id="theme" aria-label="Switch light or dark theme"><i class="fas fa-moon"></i></button><button id="saved" aria-label="Saved courses"><i class="fas fa-heart"></i><b></b></button><button id="learn" aria-label="My learning"><i class="fas fa-book-open"></i><b></b></button></div>')}
const counts=()=>{if(!ham)return;$('#saved b').textContent=favs.length;$('#learn b').textContent=Object.keys(mine).length};
document.documentElement.classList.toggle('dark',load('dark',false));
const themeButton=$('#theme');
if(themeButton){const dark=document.documentElement.classList.contains('dark');$('i',themeButton).className=`fas fa-${dark?'sun':'moon'}`;themeButton.setAttribute('aria-label',`Switch to ${dark?'light':'dark'} theme`)}
const show=h=>{box.innerHTML=h+'<div class="row"><span></span><button class="btn btn-primary" data-close>Close</button></div>';if(!box.open)box.showModal()};
const list=kind=>{const names=kind==='learn'?Object.keys(mine):favs;
show(`<h3>${kind==='learn'?'My learning':'Saved courses'}</h3>`+(names.length?names.map(n=>kind==='learn'?`<div class="row"><span>${n} (${mine[n]}%)</span><button class="details" data-step="${n}">Complete a lesson</button></div><progress max="100" value="${mine[n]}"></progress>`:`<div class="row"><span>${n}</span><button class="details" data-enroll="${n}">Enroll</button></div>`).join(''):'<p>Nothing here yet. Browse the courses page to add some.</p>'))};
// course cards
const find=n=>(window.coursesData||[]).find(c=>c.title===n);
const decorate=()=>$$('.course-card:not([data-ready])').forEach(card=>{card.dataset.ready=1;const n=$('h3',card).textContent,saved=favs.includes(n);
add(`<button class="fav ${saved?'on':''}" data-fav="${n}" aria-label="${saved?'Remove saved course':'Save course'}" aria-pressed="${saved}"><i class="fas fa-heart"></i></button>`,$('.course-image',card));
$('.course-footer',card).insertAdjacentHTML('beforebegin',`<button class="details" data-info="${n}">View details</button>`);
$('.course-footer a',card).dataset.enroll=n});
decorate();
$$('.courses-grid').forEach(g=>new MutationObserver(()=>{decorate();sortCards()}).observe(g,{childList:true}));
// sort + live search
let mode='';const all=$('#allCourses');
function sortCards(){if(!all)return;$$('.course-card',all).forEach(el=>{const c=find($('h3',el).textContent);el.style.order=!mode||!c?0:Math.round(mode==='price'?parseFloat(c.price.slice(1))*100:mode==='rating'?-c.rating*10:-c.students)})}
if(all){all.insertAdjacentHTML('beforebegin','<select class="sort" aria-label="Sort courses"><option value="">Sort: featured</option><option value="rating">Highest rated</option><option value="students">Most popular</option><option value="price">Lowest price</option></select>');
$('.sort').onchange=e=>{mode=e.target.value;sortCards()};$('#courseSearch')?.addEventListener('input',()=>$('#searchBtn')?.click())}
document.addEventListener('click',e=>{const t=e.target.closest('button,a');if(!t)return;const d=t.dataset;
if(t.id==='theme'){const on=document.documentElement.classList.toggle('dark');save('dark',on);$('i',t).className=`fas fa-${on?'sun':'moon'}`;t.setAttribute('aria-label',`Switch to ${on?'light':'dark'} theme`)}
else if(t.id==='saved'||t.id==='learn')list(t.id);
else if('close'in d)box.close();
else if(d.fav){const i=favs.indexOf(d.fav),saved=i<0;i<0?favs.push(d.fav):favs.splice(i,1);t.classList.toggle('on',saved);t.setAttribute('aria-pressed',String(saved));t.setAttribute('aria-label',saved?'Remove saved course':'Save course');save('favs',favs);toast(saved?'Saved':'Removed')}
else if(d.enroll){e.preventDefault();mine[d.enroll]??=0;save('mine',mine);toast('Enrolled in '+d.enroll);if(box.open)box.close()}
else if(d.step){mine[d.step]=Math.min(100,mine[d.step]+10);save('mine',mine);list('learn')}
else if(d.info){const c=find(d.info);show(`<h3>${c.title}</h3><p>${c.description}</p><p>${c.rating} ★, ${c.students} students</p><div class="row"><strong>${c.price}</strong><button class="btn btn-primary" data-enroll="${c.title}">Enroll now</button></div>`)}
else if(t.matches('.blog-card .btn')){e.preventDefault();const c=t.closest('.blog-card');show(`<h3>${$('h3',c).textContent}</h3><p>${$('p',c).textContent}</p><p>The full article is coming soon.</p>`)}
counts()});
counts();
// count-up stats
$$('.hero-stats h3').forEach(h=>{const [,n,s]=h.textContent.match(/(\d+)(.*)/)||[];if(!n||matchMedia('(prefers-reduced-motion:reduce)').matches)return;let start;const step=t=>{start??=t;const p=Math.min((t-start)/1400,1);h.textContent=Math.round(n*(1-(1-p)**3))+s;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)});
$('.cta-section')?.insertAdjacentHTML('beforebegin','<section class="section-padding"><div class="container faq"><div class="section-header"><h2>Common questions</h2></div>'+[['Can I learn at my own pace?','Yes. Courses are self-paced, and My Learning lets you continue recording your progress.'],['Can I revisit a course later?','Enrolled courses stay in My Learning on this device so you can pick up where you left off.'],['Which course is a good place to start?','Python for Beginners is a gentle introduction, and it is available in the course catalog.']].map(([q,a])=>`<details name="faq"><summary>${q}</summary><p>${a}</p></details>`).join('')+'</div></section>');
});

// page layout sections
document.addEventListener('DOMContentLoaded',()=>{
const q=s=>document.querySelector(s);
const section=(title,cls,items)=>`<section class="section-padding"><div class="container"><div class="section-header"><h2>${title}</h2></div><div class="strip ${cls}">${items}</div></div></section>`;
const boxes=a=>a.map(([h,p])=>`<div><h3>${h}</h3><p>${p}</p></div>`).join('');
q('.features')?.insertAdjacentHTML('beforebegin',section('Pick a subject','',[['web','code','Web development'],['data','chart-line','Data science'],['design','pen-nib','UI/UX design'],['marketing','bullhorn','Marketing']].map(([c,i,n])=>`<a href="courses.html?cat=${c}"><i class="fas fa-${i}"></i>${n}</a>`).join('')));
q('.testimonials')?.insertAdjacentHTML('beforebegin',section('How it works','steps',boxes([['Choose a course','Browse by subject or search for a skill.'],['Enroll','It appears in My learning straight away.'],['Learn and practise','Work through lessons and track your progress.']])));
q('.team')?.insertAdjacentHTML('beforebegin',section('What we stand for','',boxes([['Clarity','Lessons explain one idea at a time.'],['Practice','Every topic leads to something you build.'],['Access','Study on a phone, tablet or computer.']])));
q('.auth-section>.container')?.insertAdjacentHTML('afterbegin','<aside class="auth-side"><h2>Keep learning where you left off</h2><ul><li>Save courses for later</li><li>Track your progress</li><li>Study at your own pace</li></ul></aside>');
const cat=new URLSearchParams(location.search).get('cat');
if(cat&&/^\w+$/.test(cat))q(`.filter-btn[data-filter="${cat}"]`)?.click();
});
