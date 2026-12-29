import { For, Show } from "solid-js"
import { appConfig } from "../../functions/exports"
import { apiPath } from "../../functions/api"

function Scan() {

  return (
    <div class="card">
      <h2>Scan settings</h2>
      <div>
        <form action={apiPath + '/api/config_settings/'} method="post">
          <table><tbody>
            <tr>
              <td>Interfaces</td>
              <td><input name="ifaces" type="text" class="field" value={appConfig().Ifaces}></input></td>
            </tr>
            <tr>
              <td>Timeout (seconds)</td>
              <td><input name="timeout" type="number" class="field" value={appConfig().Timeout}></input></td>
            </tr>
            <tr>
              <td>Args for arp-scan</td>
              <td><input name="arpargs" type="text" class="field" value={appConfig().ArpArgs}></input></td>
            </tr>
            <tr>
              <td>Arp Strings</td>
              <td>
                <For each={appConfig().ArpStrs}>{arpStr =>
                  <input name="arpstrs" type="text" class="field" value={arpStr}></input>
                }</For>
                <input name="arpstrs" type="text" class="field"></input>
              </td>
            </tr>
            <tr>
              <td>Log level</td>
              <td><select name="log" class="field">
              <For each={["debug","info","warn","error"]}>{level =>
                <Show
                  when={level == appConfig().LogLevel}
                  fallback={<option value={level}>{level}</option>}
                >
                <option value={level} selected>{level}</option>
                </Show>
              }</For>
              </select></td>
            </tr>
            <tr>
              <td>Trim History (hours)</td>
              <td><input name="trim" type="number" class="field" value={appConfig().TrimHist}></input></td>
            </tr>
            <tr>
              <td>Use DB</td>
              <td><select name="usedb" class="field">
                <Show
                  when={appConfig().UseDB == "sqlite"}
                  fallback={<>
                    <option value="sqlite">sqlite</option>
                    <option value="postgres" selected>postgres</option>
                  </>}
                >
                  <option value="sqlite" selected>sqlite</option>
                  <option value="postgres">postgres</option>
                </Show>
              </select></td>
            </tr>
            <tr>
              <td>PG Connect URL</td>
              <td>
                <textarea name="pgconnect" class="field" style="width: 100%;" rows="3" wrap="soft">{appConfig().PGConnect}</textarea>
              </td>
            </tr>
            <tr>
              <td><button type="submit" class="btn primary">Save</button></td>
              <td>*Pressing <b>Save</b> button will trigger rescan</td>
            </tr>
            </tbody></table>
        </form>
      </div>
    </div>
  )
}

export default Scan