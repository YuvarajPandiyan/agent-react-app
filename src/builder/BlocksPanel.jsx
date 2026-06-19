function BlocksPanel() {
  return (
    <aside className="flex w-[260px] shrink-0 flex-col border-r border-neutral-200 bg-white">
      <div className="border-b border-neutral-200 px-4 py-3">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
          Blocks
        </h2>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        <p className="text-sm text-neutral-400">
          Block palette coming soon.
        </p>
      </div>
    </aside>
  )
}

export default BlocksPanel
