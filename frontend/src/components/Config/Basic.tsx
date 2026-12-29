import { Show } from "solid-js";
import { apiPath, apiTestNotify } from "../../functions/api"
import { appConfig } from "../../functions/exports"

function Basic() {

  const handleTestNotify = () => {
    apiTestNotify();
  };

  return (
    <div class="card">
      <h2>Basic config</h2>
      <div>
        <form action={apiPath + '/api/config/'} method="post">
          {/* Not used by this interface, kept so saving does not clear them */}
          <input type="hidden" name="theme" value={appConfig().Theme}></input>
          <input type="hidden" name="node" value={appConfig().NodePath}></input>
          <table>
          <tbody>
            <tr>
              <td>Host</td>
              <td><input name="host" type="text" class="field" value={appConfig().Host}></input></td>
            </tr>
            <tr>
              <td>Port</td>
              <td><input name="port" type="text" class="field" value={appConfig().Port}></input></td>
            </tr>
            <tr>
               <td>Color mode</td>
               <td>
                <select name="color" class="field">
                <Show
                  when={appConfig().Color == "dark"}
                  fallback={<>
                    <option value="dark">dark</option>
                    <option value="light" selected>light</option>
                  </>}
                >
                  <option value="dark" selected>dark</option>
                  <option value="light">light</option>
                </Show>
                </select>
               </td>
            </tr>
            <tr>
              <td>Shoutrrr URL</td>
              <td>
                <textarea name="shout" class="field" style="width: 100%;" rows="3" wrap="soft">{appConfig().ShoutURL}</textarea>
              </td>
            </tr>
            <tr>
              <td><button type="submit" class="btn primary">Save</button></td>
              <td><button onClick={handleTestNotify} type="button" style="float: right;" class="btn">Test notification</button></td>
              <td></td>
            </tr>
          </tbody>
          </table>
        </form>
      </div>
    </div>
  )
}

export default Basic