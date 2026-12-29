import { onCleanup } from "solid-js";
import { setSearch } from "../functions/filter";

function Search() {

  onCleanup(() => setSearch(""));

  return (
    <input onInput={e => setSearch(e.target.value)} class="form-control" placeholder="Search" style="max-width: 10em;" title="Search"></input>
  )
}

export default Search
