import { redirect } from "@remix-run/node";

// PUBLIC_INTERFACE
export async function loader() {
  // Redirect root index to /notes (defensive if route accessed directly)
  throw redirect("/notes");
}

export default function Index() {
  return null;
}
