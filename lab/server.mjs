import http from 'node:http'
import fs from 'node:fs'
import { join } from 'node:path'
import { homedir } from 'node:os'
import { randomUUID } from 'node:crypto'

const address = '127.0.0.1'
const port = Number(process.env.STUDY_PORT || 8787)
const host = address + ':' + port
const dir = process.env.STUDY_DATA || join(homedir(), '.study-lab')
const file = join(dir,'library.json')
fs.mkdirSync(dir,{recursive:true,mode:0o700})
const read = path => JSON.parse(fs.readFileSync(path,'utf8'))
const example = read(new URL('../docs/product/scenario-kit/examples/scenario-package.EX-06.json',import.meta.url))
const library = fs.existsSync(file) ? read(file) : [{id:'example',pkg:example,history:[]}]
const text = s => typeof s === 'string' && !!s.trim()
function check(ok,msg='문제 형식을 확인하세요.') {
  if (!ok) throw Object.assign(new Error(msg),{bad:true})
}
function parse(input,title,answer) {
  check(text(input),'문제 내용을 입력하세요.')
  const raw=input.trim().replace(/^```(?:json|text)?\s*\n([\s\S]*?)\n```$/i,'$1').trim()
  if (!/^[{\[]/.test(raw) || (/^\[[^"\d{\]]/.test(raw) && !raw.endsWith(']'))) {
    return {scenario:{title:title?.trim() || raw.split('\n')[0].slice(0,55)},public:{first_question:raw},answer:answer?.trim()||''}
  }
  let p
  try { p=JSON.parse(raw) } catch { check(false,'JSON을 읽을 수 없습니다. 괄호와 따옴표를 확인하세요.') }
  check(p?.schema_version==='scenario-package/0.1' && text(p.scenario?.title) && text(p.scenario.id) && text(p.public?.first_question),'scenario-package/0.1 문제 JSON 한 개가 필요합니다.')
  const q=p.private, v=q?.verification, states=q?.states?.list
  check(Array.isArray(p.public.incident?.symptoms) && p.public.incident.symptoms.every(text) &&
    text(q?.root_cause) && Array.isArray(states) && states.every(text) && states.includes(q.states.initial)
    && Array.isArray(q.observations) && Array.isArray(q.recovery_rules) && states.includes(v?.state)
    && Array.isArray(v.observation_ids) && v.observation_ids.length && [1,2,3,4].every(i=>text(q.hints?.['H'+i])),
    '증상, 원인, 상태, 가상 명령, 검증 조건과 H1~H4 힌트가 필요합니다.')
  const seen=new Set()
  function register(state,r){
    const key=JSON.stringify([state,r?.command])
    check(states.includes(state)&&text(r?.command)&&r.command===r.command.trim()&&text(r.output)&&!seen.has(key),'가상 명령이 잘못되었거나 중복됩니다.')
    seen.add(key)
  }
  const ids=new Set()
  for(const o of q.observations){
    check(text(o?.id)&&!ids.has(o.id))
    ids.add(o.id)
    register(o.state,o)
  }
  for(const r of q.recovery_rules){
    check(Array.isArray(r?.from)&&r.from.length&&states.includes(r.to)&&['safe','unsafe'].includes(r.safety))
    for(const state of r.from) register(state,r)
  }
  const reachable=new Set([q.states.initial])
  for(const s of reachable) for(const r of q.recovery_rules) if(r.from.includes(s)&&r.safety==='safe') reachable.add(r.to)
  check(reachable.has(v.state)&&v.observation_ids.every(id=>q.observations.some(o=>o.state===v.state&&o.id===id)),'복구 후 검증할 수 없는 문제입니다.')
  return p
}
function view(item) {
  const {pkg:p,id,history,active:a}=item
  return {id,title:p.scenario.title,lab:!!p.private,summary:p.scenario.summary||p.public.first_question.slice(0,95),
    minutes:p.scenario.estimated_minutes,difficulty:p.scenario.difficulty,question:p.public.first_question,
    symptoms:p.public.incident?.symptoms,impact:p.public.incident?.impact,history,
    active:a && {token:a.token,log:a.log,answer:a.answer,hints:a.hints,verified:verified(p.private,a)}}
}
function verified(q,a){
  return !!q && a.state===q.verification.state && q.verification.observation_ids.every(id=>a.observed.includes(id))
}
function update({action,id,input,title,answer,command,attempt}) {
  if(action==='list') return library.map(view)
  let index=library.findIndex(i=>i.id===id)
  let item=structuredClone(library[index])
  if(action==='import'){
    const pkg=parse(input,title,answer)
    check(!library.some(i=>pkg.private ? i.pkg.scenario.id===pkg.scenario.id : i.pkg.public.first_question===pkg.public.first_question),'이미 등록한 문제입니다.')
    item={pkg,id:randomUUID(),history:[]}
    index=library.length
  }
  check(item,'문제를 찾을 수 없습니다.')
  const q=item.pkg.private
  if(action==='start'||action==='import'){
    item.active??={state:q?.states.initial,hints:[],observed:[],log:[],answer:'',token:randomUUID()}
  } else {
    const a=item.active
    check(a && attempt===a.token,'세션이 변경되었습니다. 새로고침하세요.')
    check(typeof answer==='string'&&answer.length<=30000)
    a.answer=answer
    if(action==='command' && q){
      check(text(command)&&command.length<500)
      const obs=q.observations.find(o=>o.state===a.state&&o.command===command)
      const rule=q.recovery_rules.find(r=>r.from.includes(a.state)&&r.command===command)
      let output='현재 상태에서 사용할 수 없는 명령입니다. help로 명령 목록을 확인하세요.'
      if(obs){output=obs.output;a.observed.push(obs.id)}
      else if(rule){
        output=rule.output
        if(rule.safety==='unsafe') output+='\n주의 · 위험한 복구를 시도했습니다.'
        a.state=rule.to
        a.observed=[]
      } else if(command==='help') output=[...new Set([...q.observations,...q.recovery_rules].map(r=>r.command))].sort().join('\n')
      a.log.push({command,output})
    } else if(action==='hint'&&q&&a.hints.length<4) a.hints.push(q.hints['H'+(a.hints.length+1)])
    else if(action==='finish'){
      check(text(answer),'답안을 작성하세요.')
      item.history.unshift({date:new Date().toISOString(),answer,log:a.log,hints:a.hints,
        verified:verified(q,a),solution:q?.root_cause||item.pkg.answer,expect:q?.verification.expect})
      delete item.active
    } else check(action==='save')
  }
  const next=library.slice()
  next[index]=item
  fs.writeFileSync(file+'.tmp',JSON.stringify(next),{mode:0o600})
  fs.renameSync(file+'.tmp',file)
  library[index]=item
  return view(item)
}
const assets=new Map([['/',['index.html','text/html']],['/app.js',['app.js','text/javascript']],['/style.css',['style.css','text/css']]])
http.createServer(async(req,res)=>{
  res.setHeader('Cache-Control','no-store')
  res.setHeader('Content-Security-Policy',"default-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'none'")
  if(req.headers.host!==host) return res.writeHead(403).end()
  if(req.method==='GET'&&assets.has(req.url)){
    const [name,type]=assets.get(req.url)
    return res.writeHead(200,{'Content-Type':type+'; charset=utf-8'}).end(fs.readFileSync(new URL(name,import.meta.url)))
  }
  if(req.url!=='/api'||req.method!=='POST'||req.headers.origin!=='http://'+host||req.headers['content-type']!=='application/json') return res.writeHead(403).end()
  res.setHeader('Content-Type','application/json')
  try{
    const chunks=[]
    let size=0
    for await(const chunk of req){size+=chunk.length;check(size<=1000000,'입력 크기를 1MB 이하로 줄여주세요.');chunks.push(chunk)}
    res.end(JSON.stringify(update(JSON.parse(Buffer.concat(chunks).toString()))))
  }catch(err){
    res.writeHead(400).end(JSON.stringify({error:err.bad?err.message:'입력 형식과 로컬 저장 경로를 확인하세요.'}))
  }
}).listen(port,address,()=>console.log('Study Lab http://'+host))
