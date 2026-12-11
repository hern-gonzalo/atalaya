import "./App.css";
import ActiveSensorGrid from "./components/ActiveSensorGrid";
import TectonicControls from "./components/TectonicControls";
import SubSystemsArray from "./components/SubSystemsArray";
import HistoricalEventLogTelemetryMatrix from "./components/HistoricalEventLogTelemetryMatrix";
import Map from "./components/Map";
import LiveEventTelemetry from "./components/LiveEventTelemetry";

function App() {
  return (
    <>
      <div id="columna-izq">
        <div className="card card-body" id="ASG">
          <ActiveSensorGrid />
        </div>
        <div className="card card-body" id="TC">
          <TectonicControls />
        </div>
        <div className="card card-body" id="SSA">
          <SubSystemsArray />
        </div>
      </div>
      <div id="columna-medio">
        <div className="card card-body" id="M">
          <Map />
        </div>
        <div className="card card-body" id="HELTM">
          <HistoricalEventLogTelemetryMatrix />
        </div>
      </div>
      <div id="columna-derch">
        <div className="card card-body" id="LET">
          <LiveEventTelemetry />
        </div>
      </div>
    </>
  );
}

export default App;
