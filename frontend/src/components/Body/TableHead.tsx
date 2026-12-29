import { For, Show } from "solid-js";
import { editNames } from "../../functions/exports";
import { sort, sortBy, SortField } from "../../functions/sort";
import SelectAll from "./SelectAll";

const columns: [string, SortField][] = [
  ["Name", "Name"], ["Iface", "Iface"], ["IP", "IP"], ["MAC", "Mac"], ["Hardware", "Hw"],
  ["First seen", "First"], ["Last seen", "Date"], ["Known", "Known"], ["On", "Now"],
];

function TableHead() {

  return (
    <thead>
      <tr>
        <th style="width: 2em;"></th>
        <For each={columns}>{([label, field]) =>
          <th
            style={field === sort().field ? "color: var(--bs-primary);" : ''}
          >{label} <i
            class={"bi my-btn " + (field === sort().field && !sort().asc ? "bi-sort-up" : "bi-sort-down-alt")}
            onClick={[sortBy, field]}
            title={"Sort by " + label}
          ></i></th>
        }</For>
        <th style="width: 2em;">
          <Show
            when={editNames()}
            fallback={<i class="bi bi-pencil-fill" title="Edit"></i>}
          >
            <SelectAll></SelectAll>
          </Show>
        </th>
      </tr>
    </thead>
  )
}

export default TableHead
