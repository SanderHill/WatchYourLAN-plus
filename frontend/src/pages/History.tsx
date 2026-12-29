import { createEffect, createSignal, For } from "solid-js"
import Filter from "../components/Filter"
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
    <div class="card border-primary">
      <div class="card-header d-flex flex-wrap justify-content-between align-items-start gap-2">
        <Filter></Filter>
        <HistShow name="histShow"></HistShow>
      </div>
      <div class="card-body">
        <table class="table table-striped table-hover">
          <tbody>
            <For each={hosts()}>{(host, index) =>
            <tr>
              <td class="opacity-50" style="width: 2em;">{index()+1}.</td>
              <td>
                <a href={"/host/"+host.ID}>{shownName(host)}</a><br></br>
                <a href={"http://"+host.IP}>{host.IP}</a>
              </td>
              <td>
                <MacHistory mac={host.Mac} date=""></MacHistory>
              </td>
            </tr>
            }</For>
          </tbody> 
        </table>
      </div>
    </div>
  )
}

export default History
