import { Form } from "@remix-run/react";
import type { Note } from "./NoteList";

// PUBLIC_INTERFACE
export default function NoteEditor({ note }: { note: Note }) {
  /** Editor form for note title/content with save and delete actions */
  return (
    <div className="card w-full">
      <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
        <h2 className="text-sm font-semibold text-[#111827]">Edit Note</h2>
        <Form method="post">
          <input type="hidden" name="id" value={note.id} />
          <button
            type="submit"
            name="_action"
            value="delete"
            className="btn bg-red-500 text-white hover:bg-red-600"
          >
            Delete
          </button>
        </Form>
      </div>
      <Form method="post" className="space-y-3 p-4">
        <input type="hidden" name="id" value={note.id} />
        <label htmlFor="title" className="block text-xs font-medium text-gray-600">Title</label>
        <input
          id="title"
          className="input"
          name="title"
          defaultValue={note.title}
          placeholder="Title"
        />
        <label htmlFor="content" className="block text-xs font-medium text-gray-600">Content</label>
        <textarea
          id="content"
          className="input min-h-[200px]"
          name="content"
          defaultValue={note.content}
          placeholder="Start typing..."
        />
        <div className="pt-2">
          <button type="submit" name="_action" value="update" className="btn btn-primary">
            Save
          </button>
        </div>
      </Form>
    </div>
  );
}
