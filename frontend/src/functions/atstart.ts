import { batch } from "solid-js";
import { apiGetAllHosts, apiGetStatic } from "./api";
import { allHosts, setAllHosts, setBkpHosts, setIfaces } from "./exports";
import { filterAtStart } from "./filter";
import { sortAtStart } from "./sort";
import { setStaticIPs } from "./static";

export function runAtStart() {
  getHosts();
  // filters are kept between visits

  setInterval(() => {
    getHosts();
  }, 60000); // 60000 ms = 1 minute
}

export async function getHosts() {
  const [hosts, statics] = await Promise.all([apiGetAllHosts(), apiGetStatic()]);

  if (hosts !== null) {
    // One update, so pages never see the list before it is sorted and filtered
    batch(() => {
      setStaticIPs(statics);
      setAllHosts(hosts);
      setBkpHosts(hosts);

      listIfaces();
      sortAtStart();
      filterAtStart();
    });
  }
}

function listIfaces() {

  let ifaces:string[] = [];

  for (let host of allHosts) {
    if (!ifaces.includes(host.Iface)) {
      ifaces.push(host.Iface);
    }
  }

  setIfaces(ifaces);
}