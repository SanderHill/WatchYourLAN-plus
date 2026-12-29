import { allHosts, Host, setAllHosts } from "./exports";
import { applyFilters } from "./filter";
import { hwName } from "./mac";

export function searchFunc(s: string) {
 
  if (s != "") {

    const sl = s.toLowerCase();
    let newArray:Host[] = [];

    for (let item of allHosts) {
        
      if (searchItem(item, sl)) {
          newArray.push(item);
      }
    }

    setAllHosts(newArray);
  } else {
    applyFilters();
  }    
}

function searchItem(item:Host, sl:string) {

    const name = item.Name.toLowerCase();
    const hw = hwName(item).toLowerCase();
    const mac = item.Mac.toLowerCase();

    if ((name.includes(sl)) || (item.Iface.includes(sl)) || (item.IP.includes(sl)) || (mac.includes(sl)) || (hw.includes(sl)) || (item.Date.includes(sl))) {
        return true;
    } else {
        return false;
    }
}