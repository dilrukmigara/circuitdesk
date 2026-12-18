// Each guide and lab owns its own value. Existing arrays remain read-only fallbacks.
const Progress = (() => {
  const labs = {'linux-basics':'Linux_Basics','esp32-fundamentals':'ESP32_Fundamentals','dsa-cpp':'DSA_CPP','power-electronics':'Power_Electronics'}
  const memory = new Map()
  function get(k) {
    if(memory.has(k)) return memory.get(k)
    try { return localStorage.getItem(k) } catch { return null }
  }
  function put(k,v) {
    try { localStorage.setItem(k,v); memory.delete(k) }
    catch {
      memory.set(k,v)
      if(!document.getElementById('cd-warning')){
        const n=document.createElement('p')
        n.id='cd-warning';n.role='alert';n.textContent='Progress is temporary. Browser storage is unavailable.'
        document.body.prepend(n)
      }
    }
  }
  function old(k){try{const a=JSON.parse(get(k));return Array.isArray(a)?a:[]}catch{return []}}
  function parts(id){
    if(!labs[id])return []
    const previous=old('cd-'+labs[id]+'-v1')
    return Array.from({length:5},(_,i)=>{
      const v=get('cd.lab.'+id+'.'+i)
      return v===null?!!previous[i]:v==='1'
    })
  }
  function mode(id){
    const v=get('cd.guide.'+id)
    if(v==='1')return 'manual'
    if(v==='0')return 'open'
    if(v===null&&old('cdDone').includes(id))return 'manual'
    return labs[id]&&parts(id).every(Boolean)?'labs':'open'
  }
  function watch(fn){
    window.addEventListener('pageshow',fn)
    window.addEventListener('storage',e=>{if(!e.key||e.key.startsWith('cd.'))fn()})
  }
  return {mode,parts,watch,done:id=>mode(id)!=='open',
    mark:(id,v)=>put('cd.guide.'+id,v?'1':'0'),
    lab(id,i,v){put('cd.lab.'+id+'.'+i,v?'1':'0');put('cd.guide.'+id,'auto')}}
})()
