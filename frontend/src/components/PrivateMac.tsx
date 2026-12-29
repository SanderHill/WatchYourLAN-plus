import { Show } from "solid-js";
import { isPrivateMac } from "../functions/mac";

function PrivateMac(_props: { mac: string }) {
  return (
    <Show when={isPrivateMac(_props.mac)}>
      {" "}<span class="badge" title="Private (locally administered) address, not tied to a manufacturer">private</span>
    </Show>
  )
}

export default PrivateMac
