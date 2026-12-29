import { apiDelHost, apiEditHost, apiWOL } from "../../functions/api";
import { hwName } from "../../functions/mac";
import { staticOf } from "../../functions/static";
import PrivateMac from "../PrivateMac";
import StaticLabel from "../StaticLabel";

import { debounce } from "@solid-primitives/scheduled"; 

function HostCard(_props: any) {

  let name:string = "";

  const debouncedApi = debounce(async (val: string) => {
      await apiEditHost(_props.host.ID, val, "");
    }, 300);

  const handleInput = async (n: string) => {
    
    name = n;
    debouncedApi(n);
  };

  const handleToggle = async () => {

    if (name == "") {
      name = _props.host.Name;
    }

    await apiEditHost(_props.host.ID, name, 'toggle');
  };

  const handleDel = async () => {
    
    await apiDelHost(_props.host.ID);
    window.location.href = '/';
  };

  const handleWOL = async () => {
    
    await apiWOL(_props.host.Mac);
  };

  return (
    <div class="card">
      <h2>Host</h2>
      <div>
        <table>
          <tbody>
          <tr>
            <td>ID</td>
            <td>{_props.host.ID}</td>
          </tr>
          <tr>
            <td>Name</td>
            <td>
            <input type="text" class="field" value={_props.host.Name} placeholder={staticOf(_props.host)?.Name}
              onInput={e => handleInput(e.target.value)}></input>
            </td>
          </tr>
          <tr>
            <td>DNS name</td>
            <td>{_props.host.DNS}</td>
          </tr>
          <tr>
            <td>Iface</td>
            <td>{_props.host.Iface}</td>
          </tr>
          <tr>
            <td>IP</td>
            <td>
              <a href={"http://" + _props.host.IP} target="_blank">{_props.host.IP}</a>{" "}<StaticLabel host={_props.host}></StaticLabel>
            </td>
          </tr>
          <tr>
            <td>MAC</td>
            <td><span class="mono">{_props.host.Mac}</span><PrivateMac mac={_props.host.Mac}></PrivateMac></td>
          </tr>
          <tr>
            <td>Hardware</td>
            <td title={_props.host.Hw}>{hwName(_props.host)}</td>
          </tr>
          <tr>
            <td>First seen</td>
            <td>{_props.host.First || "-"}</td>
          </tr>
          <tr>
            <td>Last seen</td>
            <td>{_props.host.Date}</td>
          </tr>
          <tr>
            <td>Known</td>
            <td>
              <div>
                <input class="switch" type="checkbox" 
                    onClick={handleToggle}
                    checked={_props.host.Known == 1
                      ? true
                      : false
                    }
                    ></input>
              </div>
            </td>
          </tr>
          <tr>
            <td>Online</td>
            <td><div class="inline">{_props.host.Now == 1 ? "Yes" : "No"} <button type="button" onClick={handleWOL} class="btn">Wake-on-LAN</button></div>
            </td>
          </tr>
          </tbody>
        </table>
        <button type="button" style="margin-top: 14px;" onClick={handleDel} class="btn danger">Delete host</button>
      </div>
    </div>
  )
}

export default HostCard