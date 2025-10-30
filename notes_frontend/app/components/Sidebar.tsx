import { Form, NavLink } from "@remix-run/react";

// PUBLIC_INTERFACE
export default function Sidebar() {
  /** Ocean Professional left sidebar with create button and navigation */
  return (
    <aside className="sidebar hidden md:flex">
      <div className="flex h-[calc(100vh-56px)] w-64 flex-col px-3 py-4">
        <Form method="post" action="/notes">
          <button type="submit" name="_action" value="create" className="btn btn-primary w-full">
            + New Note
          </button>
        </Form>
        <nav className="mt-4 flex-1 overflow-auto">
          <NavLink
            to="/notes"
            end
            className={({ isActive }) =>
              `block rounded-md px-2 py-2 text-sm ${isActive ? "bg-blue-50 text-blue-700" : "hover:bg-gray-50"}`
            }
          >
            All Notes
          </NavLink>
        </nav>
        <div className="mt-auto text-xs text-gray-500 px-2 py-2">
          Ocean Professional
        </div>
      </div>
    </aside>
  );
}
