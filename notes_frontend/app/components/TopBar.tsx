import { Link } from "@remix-run/react";

// PUBLIC_INTERFACE
export default function TopBar() {
  /** Ocean Professional Top navigation bar */
  return (
    <header className="topbar">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
        <Link to="/notes" className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-md bg-blue-600/90 shadow-sm ring-1 ring-blue-500/30" />
          <span className="text-sm font-semibold tracking-wide text-[#111827]">
            Ocean Notes
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <a
            href="https://remix.run/docs"
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost"
          >
            Docs
          </a>
        </div>
      </div>
    </header>
  );
}
