import React from 'react'
import { createRoot } from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'
import '../src/index.css'
import App from '../src/App'
import { useWorkspaceStore } from '../src/store/workspace'
import { parseWorkspaceDocument } from '../src/lib/workspaceDocument'
import { serializeDSL } from '../src/lib/dsl'
import { extractSidecar } from '../src/lib/sidecar'

type Doc = { value: string; readOnly: boolean; change(value:string):void; onReplace(fn:(value:string)=>void):void }
declare global { interface Window { orca?: { document: { session(options:object):Promise<Doc> } } } }
const root = createRoot(document.getElementById('root')!)
function fail(message:string) { root.render(<main style={{padding:30,color:'#eee',background:'#171a20',height:'100vh',fontFamily:'sans-serif'}}><h2>Não foi possível abrir o diagrama</h2><p>{message}</p><p>O arquivo original não foi alterado.</p></main>) }
async function main() {
 if (!window.orca?.document) throw new Error('Abra este arquivo no Orca.')
 const doc = await window.orca.document.session({ debounceMs: 300 })
 if (doc.readOnly) throw new Error('A edição em modo somente leitura ainda não é compatível.')
 let loading = false
 let blocked = false
 const load = (value:string) => {
   loading = true; blocked = true
   try {
     const data = JSON.parse(value)
     if (data.format !== 'orca-c4-model' || data.version !== 1 || typeof data.dsl !== 'string') throw new Error('Formato C4 inválido ou não suportado.')
     if (/^\s*!include\b/m.test(data.dsl)) throw new Error('Arquivos com !include ainda não são suportados.')
     const parsed = parseWorkspaceDocument({ content: data.dsl, sidecarJson: data.layout ? JSON.stringify(data.layout) : undefined })
     if (parsed.errors.length || parsed.warnings.length) throw new Error('O modelo contém erros ou recursos não suportados; nenhuma alteração será salva.')
     useWorkspaceStore.getState().loadWorkspace(parsed.workspace)
     blocked = false
   } catch (e) { fail(e instanceof Error ? e.message : String(e)); throw e }
   finally { loading = false }
 }
 load(doc.value)
 doc.onReplace(value => { try { load(value) } catch { /* mantém erro visível */ } })
 useWorkspaceStore.subscribe((state, prev) => {
   if (blocked || loading || !state.workspace || state.workspace === prev.workspace) return
   try {
     const workspace = state.workspace
     doc.change(JSON.stringify({ format:'orca-c4-model', version:1, dsl:serializeDSL(workspace), layout:extractSidecar(workspace) }, null, 2) + '\n')
   } catch (e) { fail('Falha ao preparar alterações: ' + String(e)) }

 })
 root.render(<MemoryRouter initialEntries={['/collection/workspace/workspace']}><App /></MemoryRouter>)
}
void main().catch(e => fail(e instanceof Error ? e.message : String(e)))
