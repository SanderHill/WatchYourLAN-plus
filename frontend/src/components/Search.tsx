import { onCleanup } from "solid-js";
import { setSearch } from "../functions/filter";

function Search() {

  onCleanup(() => setSearch(""));

  return (
    <input onInput={e => setSearch(e.target.value)} class="field search" type="search" placeholder="Search name, IP, MAC or hardware" aria-label="Search"></input>
  )
}

export default Search
