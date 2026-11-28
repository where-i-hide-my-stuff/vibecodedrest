import { useEffect } from "react";
import { Footer, Header, OrderTray, StyleSwitcher } from "./components/Chrome";
import { DishSheetProvider } from "./components/Dish";
import { Link, useRouter } from "./lib/router";
import { useApp } from "./lib/store";
import About from "./pages/About";
import Catering from "./pages/Catering";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Menu from "./pages/Menu";

function NotFound() {
  const { t } = useApp();
  return (
    <section>
      <div className="wrap empty">
        <h1 className="disp h1">{t.notFoundTitle}</h1>
        <p className="muted">{t.notFoundText}</p>
        <Link className="btn" to="home">{t.backHome}</Link>
      </div>
    </section>
  );
}

const PAGES = { home: Home, menu: Menu, catering: Catering, about: About, contact: Contact, notfound: NotFound };

export default function App() {
  const { route } = useRouter();
  const { t } = useApp();
  const Page = PAGES[route];

  useEffect(() => {
    const label = route === "home" || route === "notfound" ? t.brandSub : t.nav[route];
    document.title = `${t.brand} · ${label}`;
  }, [route, t]);

  return (
    <DishSheetProvider>
      <Header />
      <main key={route} className="page">
        <Page />
      </main>
      <Footer />
      <OrderTray />
      <StyleSwitcher />
    </DishSheetProvider>
  );
}
