import { useRouteLoaderData, Form, Link } from "@remix-run/react";
import type { loader as notesLoader } from "./notes";
import NoteList from "~//components/NoteList";

export default function NotesIndex() {
  const data = useRouteLoaderData<typeof notesLoader>("routes/notes");
  const notes = (data?.notes as { id: string; title: string; content: string }[]) ?? [];

  return (
    <div className="space-y-4">
      <div className="md:hidden">
        <NoteList notes={notes} />
      </div>
      <div className="card p-8 text-center">
        <h2 className="text-lg font-semibold text-[#111827]">Your notes</h2>
        <p className="mt-2 text-sm text-gray-600">
          Create, edit, and manage your notes. Select a note to start editing.
        </p>
        <Form method="post" action="/notes" className="mt-4">
          <button className="btn btn-primary" name="_action" value="create" type="submit">
            Create Note
          </button>
        </Form>
        {notes.length > 0 && (
          <div className="mt-4 text-sm text-gray-600">
            or pick one from the list on the left.
          </div>
        )}
      </div>
      {notes.length > 0 && (
        <div className="md:hidden card">
          <ul>
            {notes.map((n: { id: string; title: string; content: string }) => (
              <li key={n.id} className="border-t first:border-t-0">
                <Link to={`/notes/${n.id}`} className="block px-4 py-3 hover:bg-gray-50">
                  <div className="text-sm font-medium">{n.title || "Untitled"}</div>
                  <div className="text-xs text-gray-500 line-clamp-1">{n.content}</div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
