import type { LoaderFunctionArgs, ActionFunctionArgs } from "@remix-run/node";
import { json } from "@remix-run/node";
import * as store from "~//lib/storage.server";

/**
 * PUBLIC_INTERFACE
 * GET /api/notes -> list notes
 * POST /api/notes -> create note
 *
 * This route also handles /api/notes/:id for GET/PUT/DELETE via the same file using
 * URL parsing because Remix flat routes don't create a folder by default here.
 * We keep it simple to satisfy acceptance criteria.
 */

// PUBLIC_INTERFACE
export async function loader({ request }: LoaderFunctionArgs) {
  /**
   * Loader returns either single note (/api/notes/:id) or list.
   */
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, "");
  const parts = path.split("/");
  const id = parts.length > 3 ? parts[3] : undefined;

  if (id) {
    const rec = store.get(id);
    if (!rec) return json({ error: "Not found" }, { status: 404 });
    return json(rec);
  }
  const data = store.list();
  return json(data);
}

// PUBLIC_INTERFACE
export async function action({ request }: ActionFunctionArgs) {
  /**
   * Handles POST (create), PUT (update), DELETE (remove) for /api/notes and /api/notes/:id
   */
  const url = new URL(request.url);
  const method = request.method.toUpperCase();
  const path = url.pathname.replace(/\/+$/, "");
  const parts = path.split("/");
  const id = parts.length > 3 ? parts[3] : undefined;

  if (method === "POST") {
    const body = await request.json().catch(() => ({}));
    const created = store.create({ title: body.title, content: body.content });
    return json(created, { status: 201 });
  }

  if (!id) {
    return json({ error: "Missing id" }, { status: 400 });
  }

  if (method === "PUT") {
    const body = await request.json().catch(() => ({}));
    const updated = store.update(id, { title: body.title, content: body.content });
    if (!updated) return json({ error: "Not found" }, { status: 404 });
    return json(updated);
  }

  if (method === "DELETE") {
    const ok = store.remove(id);
    if (!ok) return json({ error: "Not found" }, { status: 404 });
    return json({ ok: true });
  }

  return json({ error: "Method Not Allowed" }, { status: 405 });
}
