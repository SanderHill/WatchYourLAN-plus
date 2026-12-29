import { createSignal, Show } from "solid-js";
import { editNames, setEditNames, setSelectedIDs } from "../../functions/exports";
import { selectedHosts } from "../../functions/select";
import Filter from "../Filter";
import Search from "../Search";
import { getHosts } from "../../functions/atstart";
import { apiDelHost, apiSetKnown } from "../../functions/api";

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
    <div class="row">
      <div class="col-xl-auto mt-1 mb-1">
        <div class="d-flex justify-left">
        <Filter></Filter>
        </div>
      </div>
      <div class="col-xl mt-1 mb-1">
        <div class="d-flex justify-content-between">
        <Search></Search>
        <Show
          when={editNames()}
          fallback={<button class="btn btn-outline-primary" title="Toggle edit" onClick={[handleEditNames, true]}>Edit</button>}
        >
          <button class="btn btn-primary" title="Toggle edit" onClick={[handleEditNames, false]}>Edit</button>
        </Show>
        </div>
      </div>
      <Show when={editNames()}>
        <div class="col-12 mt-1 mb-1 d-flex flex-wrap align-items-center justify-content-end gap-2">
          <span class="me-2">{selectedHosts().length} selected</span>
          <button type="button" disabled={disabled()} onClick={() => forSelected(id => apiSetKnown(id, true))} class="btn btn-outline-primary">Mark as known</button>
          <button type="button" disabled={disabled()} onClick={() => forSelected(id => apiSetKnown(id, false))} class="btn btn-outline-primary">Mark as unknown</button>
          <button type="button" disabled={disabled()} onClick={handleDel} class="btn btn-outline-danger">Delete selected</button>
        </div>
      </Show>
    </div>
  )
}

export default CardHead
