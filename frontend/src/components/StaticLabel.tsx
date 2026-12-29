import { Match, Switch } from "solid-js";
import { Host } from "../functions/exports";
import { staticOf, staticState } from "../functions/static";

function StaticLabel(_props: { host: Host }) {
  return (
    <Switch>
      <Match when={staticState(_props.host) === "static"}>
        {" "}<span class="badge text-bg-secondary" title="Static IP address on the router">static</span>
      </Match>
      <Match when={staticState(_props.host) === "other"}>
        {" "}<span class="badge text-bg-warning" title="This is not the static IP address on the router">expected {staticOf(_props.host)?.IP}</span>
      </Match>
    </Switch>
  )
}

export default StaticLabel
