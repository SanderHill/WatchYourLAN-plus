import { For } from "solid-js";
import { ifaces, setHistUpdOnFilter } from "../functions/exports";
import { filters, setFilter, resetFilters, Filters } from "../functions/filter";

function Filter() {
  const change = (field: keyof Filters, value: string) => {
    setFilter(field, value);
    setHistUpdOnFilter(true);
  };

  const reset = () => {
    resetFilters();
    setHistUpdOnFilter(true);
  };

  return (
    <div class="row">
      <div class="col input-group">
        <span class="input-group-text">Interface</span>
        <select class="form-select filter-select" title="Filter by interface" value={filters().Iface}
          onChange={(e) => change("Iface", e.currentTarget.value)}>
          <option value="">All</option>
          <For each={ifaces()}>{(iface) => <option value={iface}>{iface}</option>}</For>
        </select>
        <span class="input-group-text">Status</span>
        <select class="form-select filter-select" title="Filter by known/unknown" value={filters().Known}
          onChange={(e) => change("Known", e.currentTarget.value)}>
          <option value="">All</option>
          <option value="1">Known</option>
          <option value="0">Unknown</option>
        </select>
        <span class="input-group-text">Connection</span>
        <select class="form-select filter-select" title="Filter by online/offline" value={filters().Now}
          onChange={(e) => change("Now", e.currentTarget.value)}>
          <option value="">All</option>
          <option value="1">Online</option>
          <option value="0">Offline</option>
        </select>
        <span class="input-group-text">MAC</span>
        <select class="form-select filter-select" title="Filter by private/regular MAC" value={filters().Mac}
          onChange={(e) => change("Mac", e.currentTarget.value)}>
          <option value="">All</option>
          <option value="private">Private</option>
          <option value="regular">Regular</option>
        </select>
        <span class="input-group-text">Static IP</span>
        <select class="form-select filter-select" title="Filter by static IP address" value={filters().Static}
          onChange={(e) => change("Static", e.currentTarget.value)}>
          <option value="">All</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
          <option value="other">Other IP</option>
        </select>
        <button onClick={reset} class="btn btn-outline-primary" title="Show all hosts">Reset</button>
      </div>
    </div>
  )
}

export default Filter
