import { Link, useLocation } from "@remix-run/react";

export type Note = {
  id: string;
  title: string;
  content: string;
  updatedAt: number;
};

// PUBLIC_INTERFACE
export default function NoteList({ notes }: { notes: Note[] }) {
  /** Renders list of notes with subtle styling */
  const location = useLocation();
  const isDetail = location.pathname.startsWith("/notes/");

  return (
    <div className={`card ${isDetail ? "hidden md:block" : "block"} md:w-80`}>
      <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
        <h2 className="text-sm font-semibold text-[#111827]">Notes</h2>
        <span className="text-xs text-gray-500">{notes.length}</span>
      </div>
      <ul className="max-h-[calc(100vh-200px)] overflow-auto">
        {notes.map((n) => (
          <li key={n.id}>
            <Link
              to={`/notes/${n.id}`}
              className="block px-4 py-3 hover:bg-gray-50"
              prefetch="intent"
            >
              <div className="line-clamp-1 text-sm font-medium text-[#111827]">
                {n.title || "Untitled"}
              </div>
              <div className="line-clamp-1 text-xs text-gray-500">
                {n.content || "No content"}
              </div>
            </Link>
          </li>
        ))}
        {notes.length === 0 && (
          <li className="px-4 py-6 text-sm text-gray-500">No notes yet.</li>
        )}
      </ul>
    </div>
  );
}
