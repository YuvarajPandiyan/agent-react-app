import { Link } from 'react-router-dom'

function TopBar() {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-neutral-200 bg-white px-4">
      <h1 className="text-sm font-semibold tracking-tight text-neutral-900">
        Website Builder
      </h1>
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled
          className="rounded-md border border-neutral-200 px-3 py-1.5 text-sm font-medium text-neutral-400"
        >
          Undo
        </button>
        <button
          type="button"
          disabled
          className="rounded-md border border-neutral-200 px-3 py-1.5 text-sm font-medium text-neutral-400"
        >
          Redo
        </button>
        <Link
          to="/preview"
          className="rounded-md bg-neutral-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-neutral-700"
        >
          Preview
        </Link>
      </div>
    </header>
  )
}

export default TopBar
