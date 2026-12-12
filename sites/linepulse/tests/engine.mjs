// Execute the original inline measurement code. Supply only the DOM hooks it uses.
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
export function engine(request, clock=performance){
  const html=readFileSync('index.html','utf8')
  const script=html.split('<script>')[1].split('</script>')[0]
  const widgets={}
  const by=id=>widgets[id]??={classList:{add(){},remove(){}}}
  const ctx={by,controller:null,result:null,rows:[],planner(){},localStorage:{},
    fetch:request,performance:clock,crypto,AbortController,AbortSignal,TextDecoder,
    names:['Download','Upload'],document:{querySelectorAll:()=>[]},
    console:{error:e=>{ctx.failure=String(e)}}}
  vm.runInNewContext(script.slice(script.indexOf('const show=')),ctx)
  return ctx
}
