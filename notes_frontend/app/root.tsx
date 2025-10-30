import type { LinksFunction, LoaderFunctionArgs } from "@remix-run/node";
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
} from "@remix-run/react";
import { redirect } from "@remix-run/node";
import TopBar from "./components/TopBar";
import Sidebar from "./components/Sidebar";
import "./tailwind.css";

// PUBLIC_INTERFACE
export const links: LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

// PUBLIC_INTERFACE
export async function loader({ request }: LoaderFunctionArgs) {
  /**
   * This loader ensures navigating to "/" redirects to "/notes"
   * to satisfy acceptance criteria.
   */
  const url = new URL(request.url);
  if (url.pathname === "/") {
    throw redirect("/notes");
  }
  return null;
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="h-full bg-[#f9fafb] text-[#111827] antialiased">
        <div className="min-h-screen flex flex-col">
          <TopBar />
          <div className="flex flex-1">
            <Sidebar />
            <main className="flex-1">
              {children}
            </main>
          </div>
        </div>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  // Keep Outlet for nested routes, include subtle gradient background
  const location = useLocation();
  return (
    <div className="min-h-full bg-gradient-to-b from-blue-500/10 to-gray-50">
      <Outlet key={location.key} />
    </div>
  );
}
