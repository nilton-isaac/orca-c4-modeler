import { useWorkspaceStore, getAllViews } from '@/store/workspace'

/** Páginas de inventário geradas pela integração Orca compartilham um prefixo. */
export default function OrcaPageNavigator() {
  const workspace = useWorkspaceStore(s => s.workspace)
  const key = useWorkspaceStore(s => s.activeViewKey)
  const setView = useWorkspaceStore(s => s.setActiveView)
  if (!workspace || !key) return null
  const match = key.match(/^(.*Pagina)([0-9]+)$/)
  if (!match) return null
  const pages = getAllViews(workspace).filter(v => v.key.startsWith(match[1]) && /^[0-9]+$/.test(v.key.slice(match[1].length))).sort((a,b) => a.key.localeCompare(b.key, undefined, { numeric: true }))
  const index = pages.findIndex(v => v.key === key)
  if (pages.length < 2 || index < 0) return null
  return <nav aria-label="Páginas de funções" style={{ position:'fixed', bottom:52, right:16, zIndex:45, display:'flex', alignItems:'center', gap:8, background:'var(--color-bg-panel)', color:'var(--color-text-primary)', border:'1px solid var(--color-border)', borderRadius:8, padding:'6px 9px' }}>
    <button aria-label="Página anterior" disabled={index===0} onClick={() => setView(pages[index-1].key)}>←</button>
    <span>Página {index+1} de {pages.length}</span>
    <button aria-label="Próxima página" disabled={index===pages.length-1} onClick={() => setView(pages[index+1].key)}>→</button>
  </nav>
}
