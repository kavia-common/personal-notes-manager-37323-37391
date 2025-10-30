import type { LoaderFunctionArgs, ActionFunctionArgs } from "@remix-run/node";
import { json, redirect } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import NoteEditor from "~//components/NoteEditor";
import { deleteNote, getNote, updateNote } from "~//lib/api.client";
import type { NoteDTO } from "~//lib/api.client";

// PUBLIC_INTERFACE
export async function loader({ params }: LoaderFunctionArgs) {
  /** Load single note by id */
  const id = params.id!;
  const controller = new AbortController();
  const note = await getNote(id, controller.signal);
  return json({ note });
}

// PUBLIC_INTERFACE
export async function action({ request, params }: ActionFunctionArgs) {
  /**
   * Handle update and delete actions from NoteEditor
   */
  const id = params.id!;
  const formData = await request.formData();
  const action = formData.get("_action");

  if (action === "delete") {
    await deleteNote(id);
    return redirect("/notes");
  }

  if (action === "update") {
    const title = (formData.get("title") as string) ?? "";
    const content = (formData.get("content") as string) ?? "";
    await updateNote(id, { title, content });
    return redirect(`/notes/${id}`);
  }

  return redirect(`/notes/${id}`);
}

export default function NoteDetail() {
  const { note } = useLoaderData<{ note: NoteDTO }>();
  return (
    <div className="space-y-4">
      <NoteEditor note={note} />
    </div>
  );
}
