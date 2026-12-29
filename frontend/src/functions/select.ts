import { allHosts, selectedIDs, setSelectedIDs } from "./exports";

// Only hosts in the current view count, so a filtered out host is never changed
export const selectedHosts = () => allHosts.filter((h) => selectedIDs().includes(h.ID));

export const allSelected = () => allHosts.length > 0 && selectedHosts().length === allHosts.length;

export function selectAll(checked: boolean) {
  setSelectedIDs(checked ? allHosts.map((h) => h.ID) : []);
}
