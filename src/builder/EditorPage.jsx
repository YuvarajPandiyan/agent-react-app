import TopBar from './TopBar'
import BlocksPanel from './BlocksPanel'
import Canvas from './Canvas'
import InspectorPanel from './InspectorPanel'

function EditorPage() {
  return (
    <div className="flex h-full flex-col bg-neutral-50 text-neutral-900">
      <TopBar />
      <div className="flex min-h-0 flex-1">
        <BlocksPanel />
        <Canvas />
        <InspectorPanel />
      </div>
    </div>
  )
}

export default EditorPage
