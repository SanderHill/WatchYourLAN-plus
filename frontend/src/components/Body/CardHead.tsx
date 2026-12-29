import { createSignal, For, Show } from "solid-js";
import { editNames, setEditNames, setSelectedIDs } from "../../functions/exports";
import { selectedHosts } from "../../functions/select";
import { sort, sortBy, SortField } from "../../functions/sort";
import Search from "../Search";
import SelectAll from "./SelectAll";
import { getHosts } from "../../functions/atstart";
import { apiDelHost, apiSetKnown } from "../../functions/api";

const sortFields: [string, SortField][] = [
  ["IP", "IP"], ["name", "Name"], ["hardware", "Hw"], ["MAC", "Mac"], ["interface", "Iface"],
  ["first seen", "First"], ["last seen", "Date"], ["known", "Known"], ["online", "Now"],
];

function CardHead() {

  const [busy, setBusy] = createSignal(false);

  const handleEditNames = (toggle: boolean) => {
    if (!toggle) {
      setSelectedIDs([]);
      getHosts();
    }
    setEditNames(toggle);
  };

  const forSelected = async (action: (id: number) => Promise<any>) => {
    setBusy(true);
    try {
      for (const host of selectedHosts()) {
        await action(host.ID);
      }
      setSelectedIDs([]);
    } catch (e) {
      alert("Not all hosts were changed: " + e);
    } finally {
      await getHosts();
      setBusy(false);
    }
  };

  const handleDel = () => {
    const n = selectedHosts().length;
    if (confirm("Delete " + n + (n === 1 ? " host?" : " hosts?"))) {
      forSelected(apiDelHost);
    }
  };

  const disabled = () => busy() || selectedHosts().length === 0;

  return (
    <>
      <div class="toolbar">
        <Search></Search>
        <select class="field" aria-label="Sort by" value={sort().field}
          onChange={e => sortBy(e.currentTarget.value as SortField, true)}>
          <For each={sortFields}>{([label, field]) => <option value={field}>Sort by {label}</option>}</For>
        </select>
        <button type="button" class="btn" title="Reverse the order" aria-label="Reverse the order"
          onClick={() => sortBy(sort().field, !sort().asc)}>{sort().asc ? "\u2191" : "\u2193"}</button>
        <button type="button" class={editNames() ? "btn primary" : "btn"} aria-pressed={editNames()}
          onClick={() => handleEditNames(!editNames())}>Edit</button>
      </div>
      <Show when={editNames()}>
        <div class="toolbar bulk">
          <label><SelectAll></SelectAll>{selectedHosts().length} selected</label>
          <button type="button" disabled={disabled()} onClick={() => forSelected(id => apiSetKnown(id, true))} class="btn">Mark as known</button>
          <button type="button" disabled={disabled()} onClick={() => forSelected(id => apiSetKnown(id, false))} class="btn">Mark as unknown</button>
          <button type="button" disabled={disabled()} onClick={handleDel} class="btn danger">Delete selected</button>
        </div>
      </Show>
    </>
  )
}

export default CardHead
