import { For, ParentProps, Show, Suspense } from "solid-js";
import { useLocation } from "@solidjs/router";
import { setAppConfig } from "../functions/exports";
import { apiGetConfig } from "../functions/api";
import Filter from "./Filter";

const pages = [["/", "Hosts"], ["/history", "History"], ["/config", "Config"]];

function Layout(_props: ParentProps) {

  const location = useLocation();
  const path = () => location.pathname.replace(/\/$/, "") || "/";

  const setTheme = (color: string | null) =>
    document.documentElement.setAttribute("data-theme", color === "light" ? "light" : "dark");

  // The last used color mode avoids a flash while the config loads
  setTheme(localStorage.getItem("color"));
  apiGetConfig().then((config) => {
    setAppConfig(config);
    localStorage.setItem("color", config.Color);
    setTheme(config.Color);
  });

  return (
    <div class="shell">
      <aside class="side">
        <a class="brand" href="/"><img src="/fs/public/favicon.png" alt=""/>WatchYourLAN</a>
        <nav class="nav">
          <For each={pages}>{([href, title]) =>
            <a href={href} aria-current={path() === href ? "page" : undefined}>{title}</a>
          }</For>
        </nav>
        <Show when={path() === "/" || path() === "/history"}>
          <Filter></Filter>
        </Show>
        <a class="source" target="_blank" href="https://github.com/SanderHill/WatchYourLAN-plus">GitHub</a>
      </aside>
      <main>
        <Suspense>{_props.children}</Suspense>
      </main>
    </div>
  )
};

export default Layout
