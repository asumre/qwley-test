const $ = selector => document.querySelector(selector)
const scenes = [
 ['Sunset','7260b450','3c723262'],['City','8759724b','fd58f49f'],
 ['Interior','81330522','c66472c6'],['Hall','a91105e3','fffddf18']
]
const jpg = id => 'assets/'+id+'.jpg'
let index = 0
function select(group,i){
 Array.from($(group).children).forEach((btn,j)=>btn.setAttribute('aria-pressed',i===j))
}
function show(i){
 index=(i+scenes.length)%scenes.length
 const [,after,before]=scenes[index]
 $('.after').src=jpg(after)
 $('.before').src=jpg(before)
 select('.scenes',index)

 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  $('.split').animate([{opacity:.35,scale:1.012},{opacity:1,scale:1}],{duration:720,easing:'ease-out'})
 }
}
scenes.forEach(([name,id],i)=>{
 const button=document.createElement('button')
 button.textContent=name
 button.onclick=()=>show(i)
 $('.scenes').append(button)

})
show(0)
for (const group of document.querySelectorAll('.scenes')) {
 group.addEventListener('keydown', e => {
  if (!['ArrowLeft','ArrowRight'].includes(e.key)) return
  e.preventDefault()
  show(index + (e.key === 'ArrowRight' ? 1 : -1))
  group.children[index].focus({preventScroll:true})
 })
}
$('input').oninput=e=>$('.split').style.setProperty('--pos',e.target.value+'%')
const files=[
 ['Windows','win','EXE · 12.5 MB',$('.primary').href],
 ['Android','android','APK · ARM64 · ~156 MB','/api/download?platform=android'],
 ['iOS','apple','IPA · 131.5 MB','https://media.githubusercontent.com/media/daniil179828/ipaqwleyshade/main/QwleyShade-2.743.1136-fixed.ipa'],
 ['Other','ext','Archive · External version','https://github.com/daniil179828/external']
]
const icon=id=>'<svg><use href="#'+id+'"/></svg>'
for(const [name,id,size,url] of files){
 const link=document.createElement('a')
 link.href=url
 link.innerHTML=icon(id)+'<span>'+name+'<small>'+size+'</small></span>'+icon('down')
 $('.files').append(link)
}
const otherLink=document.querySelector('.files a:last-child')
fetch('https://api.github.com/repos/daniil179828/external/contents/')
 .then(r=>{if(!r.ok)throw new Error();return r.json()})
 .then(list=>{
  const f=(Array.isArray(list)?list:[]).find(x=>x.type==='file'&&!x.name.startsWith('.'))
  if(f&&f.download_url)otherLink.href=f.download_url
 })
 .catch(()=>{otherLink.href='https://github.com/daniil179828/external'})
const ua=navigator.userAgent
const preferred=/Android/i.test(ua)?1:/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1)?2:0
const [platform,symbol,,url]=files[preferred]
$('.primary').href=url
$('.primary').innerHTML=icon(symbol)+'Download for '+platform
const modal=$('dialog')
document.querySelectorAll('.choose').forEach(btn=>btn.onclick=()=>modal.showModal())
$('.close').onclick=()=>modal.close()
modal.onclick=e=>{
 const b=modal.getBoundingClientRect()
 if(e.target===modal && (e.clientX<b.left || e.clientX>b.right || e.clientY<b.top || e.clientY>b.bottom)) modal.close()
}
document.addEventListener('click',e=>{
 const open=e.target.closest('.menu') && !$('nav').classList.contains('open')
 $('nav').classList.toggle('open',!!open)
 $('.menu').setAttribute('aria-expanded',!!open)
})
document.addEventListener('keydown',e=>{if(e.key==='Escape' && $('nav').classList.contains('open'))$('.menu').click()})

const translations = {
  "Shaders for Roblox. Compare the same scene with and without them.": "Шейдеры для Roblox. Сравните одну сцену с ними и без них.",
  "Lighting": "Освещение", "Shadows": "Тени", "AMD and NVIDIA": "AMD и NVIDIA",
  "Shader previews": "Примеры шейдеров",
  "Overview": "Обзор",
  "Compare": "Сравнение",
  "Launcher": "Лаунчер",
  "Download ": "Скачать ",
  "Compatibility": "Совместимость",
  "Qwley Shade works with every version of Roblox on AMD and NVIDIA graphics cards.": "Qwley Shade работает со всеми версиями Roblox на видеокартах AMD и NVIDIA.",
  "Capture in-game screenshots with NVIDIA Ansel on supported NVIDIA graphics cards.": "На совместимых видеокартах NVIDIA можно делать снимки игры с помощью NVIDIA Ansel.",
  "Open source": "Открытый код",
  "View on GitHub ↗": "Смотреть на GitHub ↗",
  "Other platforms": "Другие платформы",
  "Before and after": "С шейдерами и без",
  "Drag the slider to see how the light and shadows change in the same scene.": "Двигайте ползунок, чтобы сравнить освещение и детали в одной сцене.",
  "Original": "Без шейдеров",
  "Windows launcher": "Лаунчер для Windows",
  "Launch Roblox and check for Qwley Shade updates in one place.": "Запускайте Roblox и следите за обновлениями Qwley Shade в одном окне.",
  "Frequently asked questions": "Частые вопросы",
  "Which download should I choose?": "Как выбрать версию Qwley Shade?",
  "Choose the EXE launcher for Windows 10 or 11, the APK for ARM64 Android devices, or the IPA for iOS. See all versions in the ": "Для Windows 10 и 11 скачайте лаунчер EXE, для Android с процессором ARM64 — APK, для iOS — IPA. Все варианты доступны в ",
  "download menu": "меню загрузки",
  "How do I install the IPA on my iPhone?": "Как установить IPA на iPhone?",
  "You’ll need to sign the IPA using an app signing tool or service before you can install it on your iPhone.": "Для установки IPA понадобится подписать приложение с помощью сервиса или программы для подписи. Скачанный файл не устанавливается автоматически.",
  "Will shaders affect my FPS?": "Как шейдеры влияют на FPS?",
  "Visual effects put extra load on your GPU. Frame rate depends on your device, graphics settings and the scene you’re playing.": "Дополнительные эффекты увеличивают нагрузку на графический процессор. Частота кадров зависит от устройства, настроек графики и самой сцены.",
  "Where can I find updates?": "Где следить за обновлениями?",
  "Follow the ": "Новости проекта выходят в ",
  "Qwley Shade Telegram channel": "Telegram-канале Qwley Shade",
  " for news. The Windows launcher also includes a changelog.": ". В лаунчере для Windows также есть история изменений.",
  "Download Qwley Shade": "Скачать Qwley Shade",
  "Choose your platform to download from GitHub.": "Выберите платформу для загрузки с GitHub.",
  "The iOS app requires IPA signing before installation.": "Для установки IPA потребуется подпись приложения.",
  "Menu": "Меню",
  "Previous scene": "Предыдущая сцена",
  "Next scene": "Следующая сцена",
  "Go to comparison": "Перейти к сравнению",
  "With shaders": "С шейдерами",
  "Without shaders": "Без шейдеров",
  "Percentage shown without shaders": "Доля кадра без шейдеров",
  "Qwley Shade launcher": "Окно лаунчера Qwley Shade",
  "Close": "Закрыть",
  "Sunset": "Закат",
  "City": "Город",
  "Interior": "Интерьер",
  "Hall": "Зал",
  "Other": "Другое",
  "Archive · External version": "Архив · Внешняя версия"
}
translations['Download for '+platform]='Скачать для '+platform
for(const [,,size] of files) if(!Object.hasOwn(translations,size)) translations[size]=size.replace('.',',').replace(' MB',' МБ')
const localized = []
const walker=document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
while(walker.nextNode()){
 const node=walker.currentNode
 const original=node.data
 if(Object.hasOwn(translations,original)) localized.push(ru=>node.data=ru?translations[original]:original)
}
for(const el of document.querySelectorAll('[alt],[aria-label]')){
 const attr=el.hasAttribute('alt')?'alt':'aria-label'
 const original=el.getAttribute(attr)
 if(Object.hasOwn(translations,original)) localized.push(ru=>el.setAttribute(attr,ru?translations[original]:original))
}
function setLanguage(lang){
 const ru=lang==='ru'
 document.documentElement.lang=lang
 document.title='QWLEY SHADE — '+(ru?'Шейдеры для Roblox':'Roblox Shaders')
 $('.language span').textContent=ru?'EN':'RU'
 $('.language').setAttribute('aria-label',ru?'Switch to English':'Переключить на русский')
 $('.language').lang=ru?'en':'ru'
 localized.forEach(update=>update(ru))
}
let initial='en'
try{if(localStorage.getItem('qwley-lang')==='ru') initial='ru'}catch{}
setLanguage(initial)
$('.language').onclick=()=>{
 const lang=document.documentElement.lang==='en'?'ru':'en'
 setLanguage(lang)
 try{localStorage.setItem('qwley-lang',lang)}catch{}
}

const bar=$('header')
function updateBar(){bar.classList.toggle('compact',scrollY>40)}
updateBar()
window.addEventListener('scroll',updateBar,{passive:true})
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
if(!reduced.matches){
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries) if(entry.isIntersecting){
   entry.target.classList.add('visible')
   observer.unobserve(entry.target)
  }
 },{threshold:0.04})
 document.querySelectorAll('.window,#features>div,#launcher>div,#launcher img,#faq h2,details,.closing').forEach(el=>{
  el.classList.add('reveal')
  observer.observe(el)
 })
}

setInterval(()=>{
 if(reduced.matches||document.hidden)return
 const cells=document.querySelectorAll('.fx span')
 for(const b of cells[[0,3,1,2][tick++%4]].children)b.classList.toggle('off')
},1300)
let tick=0

// Watercolor background. Without WebGL the CSS gradient stays.
;(()=>{
 const c=$('#sky'),gl=c.getContext('webgl')
 if(!gl)return c.remove()
 const p=gl.createProgram()
 const add=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);gl.attachShader(p,s)}
 add(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}')
 add(gl.FRAGMENT_SHADER,`precision mediump float;uniform vec2 r;uniform float t;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 float f(vec2 p){return .6*n(p)+.3*n(p*2.1)+.1*n(p*4.3);}
 void main(){vec2 u=gl_FragCoord.xy/r;vec2 p=u*vec2(r.x/r.y,1.)*3.;vec2 o=.6*vec2(cos(t),sin(t));
 vec3 c=vec3(.945,.933,.973);
 c=mix(c,vec3(.561,.659,1.),smoothstep(.42,.8,f(p+o+f(p-o))));
 c=mix(c,vec3(.788,.749,.961),smoothstep(.4,.75,f(p*1.3-o+7.)));
 c=mix(c,vec3(1.),.35+.35*sin(t));
 c=mix(vec3(.169,.208,.847),c,smoothstep(.05,.5,u.y+.12*(f(p+o)-.5)));
 gl_FragColor=vec4(c,1);}`)
 gl.linkProgram(p)
 if(!gl.getProgramParameter(p,gl.LINK_STATUS))return c.remove()
 gl.useProgram(p)
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
 gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0)
 const R=gl.getUniformLocation(p,'r'),T=gl.getUniformLocation(p,'t')
 let id,seen=true
 const draw=ms=>{
  const k=Math.min(devicePixelRatio,1.5)*.4,w=c.clientWidth*k|0,h=c.clientHeight*k|0
  if(c.width!==w||c.height!==h){c.width=w;c.height=h;gl.viewport(0,0,w,h)}
  gl.uniform2f(R,w,h);gl.uniform1f(T,ms/9000*6.2832);gl.drawArrays(gl.TRIANGLES,0,3)
  if(seen&&!reduced.matches&&!document.hidden)id=requestAnimationFrame(draw)
 }
 const run=()=>{cancelAnimationFrame(id);id=requestAnimationFrame(draw)}
 new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen)run()}).observe(c)
 new ResizeObserver(run).observe(c)
 reduced.addEventListener('change',run);document.addEventListener('visibilitychange',run)
 c.addEventListener('webglcontextlost',()=>c.remove())
})()
