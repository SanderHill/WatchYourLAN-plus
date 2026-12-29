import { createSignal, Show } from "solid-js";
import { selectedIDs, setSelectedIDs } from "../../functions/exports";
import { apiEditHost } from "../../functions/api";
import { hwName } from "../../functions/mac";
import { staticOf } from "../../functions/static";
import PrivateMac from "../PrivateMac";
import StaticLabel from "../StaticLabel";

import { debounce } from "@solid-primitives/scheduled"; 

function TableRow(_props: any) {

  const [name, setName] = createSignal(_props.host.Name);
  
  const [known, setKnown] = createSignal(_props.host.Known === 1);

  const online = () => _props.host.Now === 1;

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
    <li class={"host " + (online() ? "online" : "offline") + (_props.editing ? " editing" : "")}>
      <Show when={_props.editing}>
        <input type="checkbox" class="check" aria-label="Select host"
          checked={selectedIDs().includes(_props.host.ID)}
          onChange={e => handleCheck(e.currentTarget.checked)}></input>
      </Show>
      <div class="who">
        <i class="dot" role="img" title={online() ? "Online" : "Offline"} aria-label={online() ? "Online" : "Offline"}></i>
        <div>
          <Show
            when={_props.editing}
            fallback={<>
              <a class="name" href={"/host/" + _props.host.ID}>{name() || staticOf(_props.host)?.Name || "No name"}</a>
              <Show when={!known()}>{" "}<span class="badge new" title="Not marked as known yet">new</span></Show>
            </>}
          >
            <input type="text" class="field" aria-label="Name" value={name()} placeholder={staticOf(_props.host)?.Name}
              onInput={e => handleInput(e.target.value)}></input>
          </Show>
          <small>
            {hwName(_props.host)}
            <Show when={!online()}>{" "}<span class="when" title={"Last seen " + _props.host.Date}>last seen {_props.host.Date.slice(0, 16)}</span></Show>
            <Show when={_props.host.First}>{" "}<span class="when" title={"First seen " + _props.host.First}>first seen {_props.host.First.slice(0, 10)}</span></Show>
          </small>
        </div>
      </div>
      <div class="address">
        <a class="ip" href={"http://" + _props.host.IP} target="_blank">{_props.host.IP}</a>
        <small><StaticLabel host={_props.host}></StaticLabel></small>
      </div>
      <div class="hw-mac">
        <span class="mono">{_props.host.Mac}</span>
        <small>{_props.host.Iface}<PrivateMac mac={_props.host.Mac}></PrivateMac></small>
      </div>
      <div class="known">
        <input class="switch" type="checkbox" role="switch" aria-label="Known" title="Known" checked={known()}
          onClick={handleToggle}></input>
      </div>
    </li>
  )
}

export default TableRow
