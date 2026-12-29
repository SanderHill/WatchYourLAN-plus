import { setShow, show } from "../functions/exports";

function HistShow(_props: any) {

  const handleSaveShow = (showStr: string) => {
    localStorage.setItem(_props.name, showStr);

    setShow(+showStr);
    show() == 0 ? setShow(200) : '';
  };

  return (
    <input class="field" type="number" min="1" onInput={e => handleSaveShow(e.target.value)} placeholder="Show elements" title="Number of elements to show" style="width: 11em;"></input>
  )
}

export default HistShow
