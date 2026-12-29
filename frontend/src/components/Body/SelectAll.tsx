import { createEffect } from "solid-js";
import { allSelected, selectAll, selectedHosts } from "../../functions/select";

function SelectAll() {

  let box!: HTMLInputElement;

  createEffect(() => {
    box.checked = allSelected();
    box.indeterminate = selectedHosts().length > 0 && !allSelected();
  });

  return (
    <input ref={box} type="checkbox" class="form-check-input" title="Select all"
      onChange={e => selectAll(e.currentTarget.checked)}></input>
  )
}

export default SelectAll
