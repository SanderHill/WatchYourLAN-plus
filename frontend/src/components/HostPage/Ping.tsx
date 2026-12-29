import { createSignal, For } from "solid-js";
import { apiPortScan } from "../../functions/api";

function Ping(_props: any) {

  let stop = false;

  const [beginStr, setBegin] = createSignal("");
  const [endStr, setEnd] = createSignal("");
  const [curPort, setCurPort] = createSignal("");
  const [foundPorts, setFoundPorts] = createSignal<number[]>([]);

  const handleScan = async () => {
    stop = false;
    
    let begin = Number(beginStr());
    if (Number.isNaN(begin) || begin < 1 || begin > 65535) {
      begin = 1;
    }
    let end = Number(endStr());
    if (Number.isNaN(end) || end < 1 || end > 65535) {
      end = 65535;
    }

    let portOpened:boolean;
    for (let i = begin ; i <= end; i++) {

      if (stop) {
          break;
      }
      setCurPort(i.toString());
      portOpened = await apiPortScan(_props.IP, i);
      if (portOpened) {
        setFoundPorts([...foundPorts(), i]);
      }
    }
  };

  const handleStop = () => {
    if (stop) {
      setBegin(curPort());
      handleScan();
    } else {
      stop = true;
    }
  }

  return (
    <div class="card">
      <h2>Port Scan</h2>
      <div>
        <form class="inline" style="flex-wrap: nowrap;">
          <input type="text" class="field" placeholder="1" aria-label="First port"
            onInput={e => setBegin(e.target.value)}></input>
          <input type="text" class="field" placeholder="65535" aria-label="Last port"
            onInput={e => setEnd(e.target.value)}></input>
          <button type="button" onClick={handleScan} class="btn primary">Scan</button>
        </form>
        {curPort() != ""
        ? <div class="inline between wide">
            <button type="button" onClick={handleStop} class="btn">Stop/Continue</button>
            <div>Scanning port: {curPort()}</div>
          </div>
        : <></>
        }
        <div class="ports">
        <For each={foundPorts()}>{(port) =>
          <a href={"http://" + _props.IP + ":" + port} target="_blank">{port}</a>
        }</For>
        </div>
      </div>
    </div>
  )
}

export default Ping