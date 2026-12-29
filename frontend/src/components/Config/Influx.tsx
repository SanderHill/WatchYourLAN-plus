import { apiPath } from "../../functions/api"
import { appConfig } from "../../functions/exports"

function Influx() {

  return (
    <div class="card">
          <h2>InfluxDB2 config</h2>
          <div>
            <form action={apiPath + '/api/config_influx/'} method="post">
              <table><tbody>
                <tr>
                  <td>Enable</td>
                  <td>
                    <div>
                      {appConfig().InfluxEnable
                        ? <input class="switch" type="checkbox" name="enable" checked></input>
                        : <input class="switch" type="checkbox" name="enable"></input>
                      }
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>Address</td>
                  <td><input name="addr" type="text" class="field" value={appConfig().InfluxAddr}></input></td>
                </tr>
                <tr>
                  <td>Token</td>
                  <td><input name="token" type="text" class="field" value={appConfig().InfluxToken}></input></td>
                </tr>
                <tr>
                  <td>Org</td>
                  <td><input name="org" type="text" class="field" value={appConfig().InfluxOrg}></input></td>
                </tr>
                <tr>
                  <td>Bucket</td>
                  <td><input name="bucket" type="text" class="field" value={appConfig().InfluxBucket}></input></td>
                </tr>
                <tr>
                  <td>Skip TLS verify</td>
                  <td>
                    <div>
                      {appConfig().InfluxSkipTLS
                        ? <input class="switch" type="checkbox" name="skip" checked></input>
                        : <input class="switch" type="checkbox" name="skip"></input>
                      }
                    </div>
                  </td>
                </tr>
                <tr>
                  <td><button type="submit" class="btn primary">Save</button></td>
                  <td></td>
                </tr>
              </tbody></table>
            </form>
          </div>
        </div>
  )
}

export default Influx