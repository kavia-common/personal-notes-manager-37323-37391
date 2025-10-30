import type { ActionFunctionArgs } from "@remix-run/node";
import { json, redirect } from "@remix-run/node";
import { Form, Outlet, useLoaderData } from "@remix-run/react";
import NoteList, { type Note } from "~//components/NoteList";
import { createNote, listNotes } from "~//lib/api.client";

// PUBLIC_INTERFACE
export async function loader() {
  /** Load list of notes from API client */
  const controller = new AbortController();
  const notes = await listNotes(controller.signal);
  return json({ notes });
}

// PUBLIC_INTERFACE
export async function action({ request }: ActionFunctionArgs) {
  /**
   * Create note when _action=create from sidebar or mobile header
   */
  const formData = await request.formData();
  const act = formData.get("_action");
  if (act === "create") {
    const created = await createNote({ title: "Untitled", content: "" });
    return redirect(`/notes/${created.id}`);
  }
  return redirect("/notes");
}

export default function NotesLayout() {
  const { notes } = useLoaderData<typeof loader>();
  return (
    <div className="mx-auto flex max-w-7xl gap-4 px-4 py-4">
      <div className="md:hidden w-full">
        <Form method="post" replace>
          <button type="submit" name="_action" value="create" className="btn btn-primary w-full">
            + New Note
          </button>
        </Form>
      </div>
      <div className="hidden md:block">
        <NoteList notes={notes as unknown as Note[]} />
      </div>
      <div className="flex-1">
        <Outlet />
      </div>
    </div>
  );
}
