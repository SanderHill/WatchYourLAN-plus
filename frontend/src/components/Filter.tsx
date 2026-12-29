import { createSignal, For, Show } from "solid-js";
import { bkpHosts, ifaces, setHistUpdOnFilter } from "../functions/exports";
import { countWith, filters, setFilter, resetFilters, Filters } from "../functions/filter";

type Option = [label: string, value: string];
type Group = [title: string, field: keyof Filters, options: Option[]];

function Filter() {

  const [open, setOpen] = createSignal(false);

  const groups = (): Group[] => [
    ["Status", "Known", [["New", "0"], ["Known", "1"]]],
    ["Connection", "Now", [["Online", "1"], ["Offline", "0"]]],
    ["Address", "Static", [["Static", "yes"], ["Not static", "no"], ["Wrong IP", "other"]]],
    ["MAC", "Mac", [["Private", "private"], ["Regular", "regular"]]],
    ["Interface", "Iface", ifaces().map((i): Option => [i || "None", i])],
  ];
  const active = () => Object.values(filters()).filter((v) => v !== "").length;

  // A second click on the same filter turns it off
  const toggle = (field: keyof Filters, value: string) => {
    setFilter(field, filters()[field] === value ? "" : value);
    setHistUpdOnFilter(true);
  };

  const reset = () => {
    resetFilters();
    setHistUpdOnFilter(true);
  };

  return (
    <>
    <button type="button" class="btn filter-toggle" aria-expanded={open()} onClick={() => setOpen(!open())}>
      Filters{active() > 0 ? " (" + active() + ")" : ""}
    </button>
    <div class={"filters" + (open() ? " open" : "")}>
      <h2>Show</h2>
      <button type="button" aria-pressed={active() === 0} onClick={reset}>
        <span>All hosts</span><span>{bkpHosts().length}</span>
      </button>
      <For each={groups()}>{([title, field, options]) =>
        <>
        <h2>{title}</h2>
        <For each={options}>{([label, value]) =>
          <Show when={value !== ""}>
            <button type="button" aria-pressed={filters()[field] === value} onClick={() => toggle(field, value)}>
              <span>{label}</span><span>{countWith(field, value)}</span>
            </button>
          </Show>
        }</For>
        </>
      }</For>
    </div>
    </>
  )
}

export default Filter
