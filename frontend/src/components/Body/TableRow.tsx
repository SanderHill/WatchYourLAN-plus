import { createSignal, Show } from "solid-js";
import { editNames, selectedIDs, setSelectedIDs } from "../../functions/exports";
import { apiEditHost } from "../../functions/api";
import { hwName } from "../../functions/mac";
import { staticOf } from "../../functions/static";
import PrivateMac from "../PrivateMac";
import StaticLabel from "../StaticLabel";

import { debounce } from "@solid-primitives/scheduled"; 

function TableRow(_props: any) {

  const [name, setName] = createSignal(_props.host.Name);
  
  const hw = hwName(_props.host);

  let now = <i class="bi bi-circle-fill" style="color:var(--bs-gray-500);"></i>;
  if (_props.host.Now == 1) {
    now = <i class="bi bi-check-circle-fill" style="color:var(--bs-success);"></i>;
  };

  const [known, setKnown] = createSignal(_props.host.Known === 1);

  const debouncedApi = debounce(async (val: string) => {
    await apiEditHost(_props.host.ID, val, "");
  }, 300);

  const handleInput = async (n: string) => {
    setName(n);
    debouncedApi(n);
  };
  const handleToggle = async () => {
    setKnown(!known());
    await apiEditHost(_props.host.ID, name(), "toggle");
  };

  const handleCheck = (checked: boolean) => {
    const id = _props.host.ID;
    setSelectedIDs(prev => {
      if (checked) {
        return prev.includes(id) ? prev : [...prev, id];
      } else {
        return prev.filter(item => item !== id);
      }
    });
  };

  return (
    <tr>
      <td class="opacity-50">{_props.index}.</td>
      <td>
        <Show
          when={editNames()}
          fallback={<>{name() || staticOf(_props.host)?.Name}<Show when={!known()}>{" "}<span class="badge text-bg-primary" title="Not marked as known yet">new</span></Show></>}
        >
          <input type="text" class="form-control" value={name()} placeholder={staticOf(_props.host)?.Name}
            onInput={e => handleInput(e.target.value)}></input>
        </Show>
      </td>
      <td>{_props.host.Iface}</td>
      <td><a href={"http://" + _props.host.IP} target="_blank">{_props.host.IP}</a><StaticLabel host={_props.host}></StaticLabel></td>
      <td>{_props.host.Mac}<PrivateMac mac={_props.host.Mac}></PrivateMac></td>
      <td title={_props.host.Hw}>{hw.length > 12 ? hw.slice(0,12)+".." : hw}</td>
      <td class="text-nowrap" title={_props.host.First || "Seen before this was recorded"}>{_props.host.First.slice(0, 10) || "-"}</td>
      <td class="text-nowrap">{_props.host.Date}</td>
      <td>
        <div class="form-check form-switch">
          <input class="form-check-input" type="checkbox" checked={known()}
            onClick={handleToggle}></input>
        </div>
      </td>
      <td>{now}</td>
      <td>
        <Show
          when={editNames()}
          fallback={
          <a href={"/host/" + _props.host.ID}>
            <i class="bi bi-three-dots-vertical my-btn p-2" title="More"></i>
          </a>}
        >
          <input
            type="checkbox"
            class="form-check-input"
            checked={selectedIDs().includes(_props.host.ID)}
            onChange={e => handleCheck((e.target as HTMLInputElement).checked)}
          />
        </Show>
      </td>
    </tr>
  )
}

export default TableRow
