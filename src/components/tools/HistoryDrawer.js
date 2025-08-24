// src/components/tools/HistoryDrawer.js
import "../../styles/HistoryDrawer.css"

export default function HistoryDrawer({ history, onClose, onLoad, onPlay }) {
  return (
    <div className="history-drawer-overlay">
      <div className="history-drawer">
        <button className="close-btn" onClick={onClose}>×</button>
        <h3>Your History</h3>
        <div className="history-list">
          {history.length === 0 && <div className="no-history">No history entries</div>}
          {history.map((item, idx) => (
            <div key={idx} className="history-item">
              <div className="history-seq">{item}</div>
              <div className="history-actions">
                <button onClick={() => onLoad(item)}>Load</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
