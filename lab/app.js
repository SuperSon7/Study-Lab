const $=s=>document.querySelector(s)
const main=$('main')
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const date=s=>new Date(s).toLocaleString('ko-KR',{dateStyle:'medium',timeStyle:'short'})
let current,timer,queue=Promise.resolve()
function run(fn){
  queue=queue.then(fn).catch(e=>{
    const box=$('[role=alert]')
    box.textContent=e.message
    const parent=$('dialog').open?$('dialog'):document.body
    parent.append(box)
    box.hidden=false
    clearTimeout(box.timeout)
    box.timeout=setTimeout(()=>box.hidden=true,5500)
  })
}
async function api(action,data={}){
  const r=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...data})})
  const result=await r.json()
  if(!r.ok)throw Error(result.error)
  return result
}
function button(name,label,style=''){return '<button class="'+style+'" data-act="'+name+'">'+label+'</button>'}
function show(html,page=''){
  main.innerHTML=html
  $('#library').classList.toggle('selected',page==='list')
  $('#history').classList.toggle('selected',page==='history')
  window.scrollTo(0,0)
}
function meta(i){return [i.lab?'가상 터미널':'서술형',i.difficulty,i.minutes&&i.minutes+'분'].filter(Boolean).map(esc).join('　·　')}
async function home(history=false){
  const items=(await api('list')).reverse()
  current=null
  const records=items.flatMap(i=>i.history.map((r,n)=>({i,n,r}))).sort((a,b)=>b.r.date.localeCompare(a.r.date))
  if(history){
    show('<h1>풀이 기록</h1><p>제출한 답안과 실습 과정을 다시 확인하세요.</p>'+
      (records.map(({i,n,r})=>'<article class="row"><div><small>'+date(r.date)+'</small><h3>'+esc(i.title)+'</h3></div>'+button('record/'+i.id+'/'+n,'기록 보기 →')+'</article>').join('')||'<article>아직 제출한 풀이가 없습니다. '+button('list','문제 고르기')+'</article>'),'history')
    return
  }
  show('<div class="row"><div><small>DEVOPS GYM</small><h1>문제 목록</h1></div>'+button('import','＋ 문제 가져오기','primary')+'</div>'+
    '<p>총 '+items.length+'문제　·　진행 중 '+items.filter(i=>i.active).length+'개　·　제출 '+records.length+'회</p>'+
    items.map(i=>'<article class="row"><div><small>'+(i.id==='example'?'예제　/　':'')+meta(i)+'</small><h2>'+esc(i.title)+'</h2><p>'+esc(i.summary)+'</p></div><aside>'+
    (i.history.length?button('record/'+i.id+'/0','최근 기록'):'')+button('start/'+i.id,i.active?'이어 풀기 →':i.history.length?'다시 풀기 →':'시작하기 →','primary')+'</aside></article>').join('')+
    '<p class="note">GPT에서 받은 문제가 있나요? ‘문제 가져오기’에서 원문을 붙여 넣거나 파일을 선택하세요.</p>','list')
}
function logHtml(log){return log.map(l=>'<pre><strong>› '+esc(l.command)+'</strong>\n'+esc(l.output)+'</pre>').join('')}
function hints(h){return h.map((s,n)=>'<p><strong>H'+(n+1)+'</strong>　'+esc(s)+'</p>').join('')}
function problem(i){
  return '<small>'+meta(i)+'</small><h1>'+esc(i.title)+'</h1><article>'+
    (i.lab?'<h3>장애 상황</h3><p>'+esc(i.symptoms.join('\n'))+'</p><p>'+esc(i.impact)+'</p>':'')+
    '<pre>'+esc(i.question)+'</pre></article>'
}
function practice(i){
  current=i
  show(button('list','← 문제 목록','link')+problem(i)+'<div class="'+(i.lab?'grid':'')+'">'+
    (i.lab?'<section><div class="terminal"><h3>가상 터미널</h3><div id="log" aria-live="polite"></div><form id="shell"><strong>›</strong><input id="cmd" aria-label="가상 명령" autocomplete="off" maxlength="499" placeholder="help로 명령 보기" required><button>실행</button></form></div><p id="verified"></p><div id="tips"></div>'+button('hint','힌트')+'</section>':'')+
    '<article><h3>내 답안</h3><textarea rows="11" maxlength="30000" id="answer" placeholder="가설과 근거, 해결 방법, 확인한 결과를 기록하세요.">'+esc(i.active.answer)+'</textarea><footer><span id="status">저장됨</span>'+button('finish','답안 제출','primary')+'</footer></article></div>')
  $('#answer').oninput=()=>{
    $('#status').textContent='저장 중…'
    clearTimeout(timer)
    timer=setTimeout(()=>run(save),350)
  }
  if(i.lab){
    refresh(i.active)
    $('#shell').onsubmit=e=>{
      e.preventDefault()
      const command=$('#cmd').value.trim()
      $('#cmd').value=''
      run(()=>send('command',{command}))
      $('#cmd').focus()
    }
  }
}
function refresh(a){
  $('#log').innerHTML='<pre>문제에 등록된 명령만 시뮬레이션합니다.\nhelp 입력 시 복구 명령도 표시됩니다.</pre>'+logHtml(a.log)
  $('#log').scrollTop=$('#log').scrollHeight
  $('#verified').textContent=a.verified?'✓ 복구 후 관측 조건 충족':'복구 후 지표를 다시 관측하세요.'
  $('#tips').innerHTML=hints(a.hints)
  const b=$('[data-act=hint]')
  b.disabled=a.hints.length>=4
  b.textContent=b.disabled?'모든 힌트 확인':'힌트 H'+(a.hints.length+1)+' 보기'
}
async function send(action,data={}){
  const answer=$('#answer').value
  const i=await api(action,{id:current.id,attempt:current.active.token,answer,...data})
  if(action==='finish')return result(i,0)
  current=i
  if($('#answer').value===answer)$('#status').textContent='저장됨'
  if(i.lab&&action!=='save')refresh(i.active)
}
async function save(){
  if(current&&$('#answer').value!==current.active.answer)await send('save')
}
function result(i,n){
  current=null
  const r=i.history[n]
  show(button('history','← 풀이 기록','link')+problem(i)+'<article><small>'+date(r.date)+'　·　제출 완료</small><h3>내 답안</h3><pre>'+esc(r.answer)+'</pre>'+
    (r.solution?'<hr><h3>참고 해설</h3><pre>'+esc(r.solution)+'</pre>':'')+
    (i.lab?'<h3>복구 검증 · '+(r.verified?'관측 조건 충족':'미완료')+'</h3><p>'+esc(r.expect)+'</p><details><summary>명령 '+r.log.length+'개 · 힌트 '+r.hints.length+'개</summary>'+logHtml(r.log)+hints(r.hints)+'</details>':'')+
    '<p>자동 채점 없이 직접 검토하는 기록입니다.</p><footer>'+button('list','문제 목록')+button('start/'+i.id,i.active?'이어 풀기':'다시 풀기','primary')+'</footer></article>','history')
}
function navigate(act){
  run(async()=>{
    const [action,id,n]=act.split('/')
    if(action==='finish'){
      if(!$('#answer').value.trim())throw Error('답안을 작성하세요.')
      if(confirm('답안을 제출하고 풀이를 마칠까요?'))await send('finish')
      return
    }
    if(action==='hint')return send('hint')
    await save()
    if(action==='import')$('dialog').showModal()
    if(action==='list'||action==='history')await home(action==='history')
    if(action==='start')practice(await api('start',{id}))
    if(action==='record')result((await api('list')).find(i=>i.id===id),Number(n))
  })
}
main.onclick=e=>{if(e.target.dataset.act)navigate(e.target.dataset.act)}
$('#home').onclick=$('#library').onclick=()=>navigate('list')
$('#history').onclick=()=>navigate('history')
$('#cancel').onclick=()=>$('dialog').close()
$('#file').onchange=e=>run(async()=>{
  const f=e.target.files[0]
  if(!f)return
  if(f.size>950000)throw Error('파일은 950KB까지 가능합니다.')
  $('#source').value=await f.text()
})
$('#import').onsubmit=e=>{
  e.preventDefault()
  run(async()=>{
    const i=await api('import',{input:$('#source').value,title:$('#title').value,answer:$('#solution').value})
    $('dialog').close()
    $('#import').reset()
    practice(i)
  })
}
window.onbeforeunload=e=>{if(current&&$('#answer').value!==current.active.answer){e.preventDefault();e.returnValue=true}}
run(()=>home())
