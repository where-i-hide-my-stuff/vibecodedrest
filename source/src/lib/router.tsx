import { createContext, useCallback, useContext, useEffect, useState, type AnchorHTMLAttributes, type ReactNode } from "react";

export type Route = "home" | "menu" | "catering" | "about" | "contact" | "notfound";
export const ROUTES: Exclude<Route, "notfound">[] = ["home", "menu", "catering", "about", "contact"];

// Normal builds use real paths (/menu) for SEO. The single-file preview build uses #menu.
const HASH_MODE = import.meta.env.VITE_ROUTER === "hash";
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

function readRoute(): Route {
  const raw = HASH_MODE
    ? window.location.hash.replace(/^#/, "")
    : window.location.pathname.slice(BASE.length).replace(/^\/|\/$/g, "");
  if (raw === "") return "home";
  return (ROUTES as string[]).includes(raw) ? (raw as Route) : "notfound";
}

export function hrefFor(route: Route): string {
  if (HASH_MODE) return `#${route}`;
  return route === "home" ? `${BASE}/` : `${BASE}/${route}`;
}

type RouterValue = { route: Route; go: (r: Route) => void };
const RouterContext = createContext<RouterValue>({ route: "home", go: () => {} });

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>(readRoute);

  useEffect(() => {
    const sync = () => setRoute(readRoute());
    window.addEventListener(HASH_MODE ? "hashchange" : "popstate", sync);
    return () => window.removeEventListener(HASH_MODE ? "hashchange" : "popstate", sync);
  }, []);

  const go = useCallback((r: Route) => {
    if (HASH_MODE) {
      window.location.hash = r;
    } else {
      window.history.pushState(null, "", hrefFor(r));
      setRoute(r);
    }
    window.scrollTo(0, 0);
  }, []);

  return <RouterContext.Provider value={{ route, go }}>{children}</RouterContext.Provider>;
}

export const useRouter = () => useContext(RouterContext);

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: Route };

export function Link({ to, onClick, ...rest }: LinkProps) {
  const { go } = useRouter();
  return (
    <a
      href={hrefFor(to)}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        go(to);
      }}
      {...rest}
    />
  );
}
