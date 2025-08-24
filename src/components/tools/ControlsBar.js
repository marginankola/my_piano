// src/components/tools/ControlsBar.js
import "../../styles/ControlsBar.css"


export default function ControlsBar({ onClear, onSave, onHistory, onPlay }) {
  return (
    <div className="controls-bar">
      <button className="control-btn" onClick={onClear}>Clear</button>
      <button className="control-btn" onClick={onSave}>Save</button>
      <button className="control-btn" onClick={onHistory}>History</button>
    </div>
  );
}
