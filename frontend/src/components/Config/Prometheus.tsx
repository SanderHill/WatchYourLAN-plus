import { apiPath } from "../../functions/api"
import { appConfig } from "../../functions/exports"

function Prometheus() {

  return (
    <div class="card">
      <h2>Prometheus config</h2>
      <div>
        <form action={apiPath + '/api/config_prometheus/'} method="post">
          <table><tbody>
            <tr>
              <td>Enable</td>
              <td>
                <div>
                  {appConfig().PrometheusEnable
                    ? <input class="switch" type="checkbox" name="enable" checked></input>
                    : <input class="switch" type="checkbox" name="enable"></input>
                  }
                </div>
              </td>
            </tr>
            <tr>
              <td><button type="submit" class="btn primary">Save</button></td>
              <td>
                <a href="/metrics" target="_blank">/metrics</a>
              </td>
            </tr>
          </tbody></table>
        </form>
      </div>
    </div>
  )
}

export default Prometheus