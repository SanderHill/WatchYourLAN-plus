import About from "../components/Config/About"
import Basic from "../components/Config/Basic"
import Donate from "../components/Config/Donate"
import Influx from "../components/Config/Influx"
import Prometheus from "../components/Config/Prometheus"
import Scan from "../components/Config/Scan"

function Config() {

  return (
    <div class="columns">
      <div>
        <Basic></Basic>
        <Scan></Scan>
        <Donate></Donate>
      </div>
      <div>
        <Influx></Influx>
        <Prometheus></Prometheus>
        <About></About>
      </div>
    </div>
  )
}

export default Config
