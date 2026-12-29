import test from 'node:test'
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {mkdtempSync,readFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'

test('local import, practice and persistence',async t=>{
  const dir=mkdtempSync(join(tmpdir(),'lab-'))
  const origin='http://127.0.0.1:18789'
  const start=async()=>{
    const proc=spawn(process.execPath,['lab/server.mjs'],{env:{...process.env,STUDY_DATA:dir,STUDY_PORT:'18789'}})
    t.after(()=>proc.kill())
    await Promise.race([once(proc.stdout,'data'),once(proc,'exit').then(()=>{throw Error('startup failed')})])
    return proc
  }
  const first=await start()
  async function api(action,data={}){
    const res=await fetch(origin+'/api',{method:'POST',headers:{origin,'Content-Type':'application/json'},body:JSON.stringify({action,...data})})
    return res.json()
  }
  assert.equal((await fetch(origin+'/api',{method:'POST'})).status,403)
  assert.equal((await fetch(origin+'/library.json')).status,403)
  const pkg=JSON.parse(readFileSync('docs/product/scenario-kit/examples/scenario-package.EX-06.json'))
  pkg.scenario.id='TEST'
  const input=JSON.stringify(pkg)
  const lab=await api('import',{input})
  assert.ok(lab.lab)
  assert.ok(!JSON.stringify(lab).includes(pkg.private.root_cause))
  assert.ok((await api('import',{input})).error)
  assert.ok((await api('import',{input:'{bad'})).error)
  const data={id:lab.id,attempt:lab.active.token,answer:'복구 확인'}
  let state
  for(const command of ['gym jobs pause report-batch','gym pool status orders-api','gym metrics orders-api latency']){
    state=await api('command',{...data,command})
  }
  assert.ok(state.active.verified)
  assert.equal((await api('finish',data)).history[0].solution,pkg.private.root_cause)
  assert.ok((await api('save',data)).error)
  const item=await api('import',{input:'첫 번째 문제',answer:'참고 답안'})
  await api('save',{id:item.id,attempt:item.active.token,answer:'임시 답안'})
  first.kill()
  await once(first,'exit')
  await start()
  const saved=(await api('list')).find(i=>i.id===item.id)
  assert.equal(saved.active.answer,'임시 답안')
})
