import { For, onMount } from "solid-js";

import { allHosts, editNames } from "../functions/exports";

import TableRow from "../components/Body/TableRow";
import CardHead from "../components/Body/CardHead";
import { getHosts } from "../functions/atstart";

function Body() {

  onMount(() => {
    getHosts();
  });

  return (
    <>
      <CardHead></CardHead>
      <ul class="hosts">
        <For each={allHosts} fallback={<li class="empty">No hosts to show</li>}>{(host) =>
          <TableRow host={host} editing={editNames()}></TableRow>
        }</For>
      </ul>
    </>
  )
}

export default Body
