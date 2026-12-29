import { createEffect, createSignal, For } from "solid-js"
import { allHosts, histUpdOnFilter, Host, setHistUpdOnFilter, setShow, show } from "../functions/exports"
import MacHistory from "../components/MacHistory"
import HistShow from "../components/HistShow"
import { shownName } from "../functions/static"

function History() {

  // Own copy, so the minutely refresh of allHosts does not rebuild every row
  const [hosts, setHosts] = createSignal<Host[]>([...allHosts]);

  const showStr = localStorage.getItem("histShow") as string;
  setShow(+showStr);
  (show() === 0 || isNaN(show())) ? setShow(200) : '';
  
  createEffect(() => {
    // On a direct visit the hosts arrive after this page is shown
    if (histUpdOnFilter() || (hosts().length === 0 && allHosts.length > 0)) {
      setHosts([...allHosts]);
      setHistUpdOnFilter(false);
    }
  });

  return (
    <>
      <div class="toolbar">
        <HistShow name="histShow"></HistShow>
      </div>
      <ul class="hosts history">
        <For each={hosts()} fallback={<li class="empty">No hosts to show</li>}>{(host) =>
          <li class={"host " + (host.Now === 1 ? "online" : "offline")}>
            <div>
              <a class="name" href={"/host/" + host.ID}>{shownName(host) || "No name"}</a>
              <small><a class="ip" href={"http://" + host.IP} target="_blank">{host.IP}</a></small>
            </div>
            <div class="boxes">
              <MacHistory mac={host.Mac} date=""></MacHistory>
            </div>
          </li>
        }</For>
      </ul>
    </>
  )
}

export default History
