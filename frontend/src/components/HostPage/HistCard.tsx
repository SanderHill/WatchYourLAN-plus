import { createSignal, onMount } from "solid-js";
import { setShow } from "../../functions/exports";
import MacHistory from "../MacHistory"

function HistCard(_props: any) {

  const [today, setToday] = createSignal('');

  onMount(() => {
    setShow(15000);
    setToday(new Date().toLocaleDateString("en-CA"));
  });

  const handleDate = (date: string) => {
    setToday("");
    setToday(date);
  };

  return (
    <div class="card">
      <h2 class="inline">
        <label for="hist-date">Host history for</label>
        <input id="hist-date" type="date" class="field" style="width: auto;" value={today()}
          onInput={(e) => handleDate(e.currentTarget.value)}></input>
      </h2>
      <div class="boxes">
      {_props.mac !== "" && today() !== ""
      ? <MacHistory mac={_props.mac} date={today()}></MacHistory>
      : <>Loading...</>
      }
      </div>
    </div>
  )
}

export default HistCard