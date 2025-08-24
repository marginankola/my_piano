import ControlsBar from "./ControlsBar";
import HistoryDrawer from "./HistoryDrawer";
import useNotepadHistory from "./useNotepadHistory";
import "../../styles/Notepad.css";

export default function Notepad({ recNotes, setRecNotes, onPlaySequence }) {
  // Custom hook for history and modal
  const {
    history,
    addHistory,
    clearHistory,
    loadHistory,
    showHistory,
    setShowHistory,
  } = useNotepadHistory(recNotes, setRecNotes);

  // Split notes string into array for chip display
  const notesArray = recNotes ? recNotes.trim().split(/\s+/) : [];

  return (
    <>
      <div className="notepad-beautiful noselect">
        {/* Mouse tracking/canvas can be removed if not needed */}
        {/* <div className="notepad-canvas">
          {Array.from({ length: 20 }, (_, i) => (
            <div key={i} className="tracker-zone"></div>
          ))}
        </div> */}
        <div className="notepad-content">
          {/* Top decorative screws */}
          <div className="notepad-screws">
            <div className="screw"></div>
            <div className="screw"></div>
          </div>

          {/* Main chip input area */}
          <div className="chip-input-area">
            {notesArray.length === 0 && (
              <div className="chip-placeholder">Your key record</div>
            )}
            {notesArray.map((note, idx) => (
              <span key={idx} className="note-chip">
                {note}
              </span>
            ))}
          </div>

          {/* Vintage cassette tape wheels */}
          <div className="tape-wheels">
            <div className="tape-wheel"></div>
            <div className="tape-counter">
              {String(recNotes?.length || 0).padStart(2, '0')}
            </div>
            <div className="tape-wheel"></div>
          </div>

          {/* Controls bar */}
          <ControlsBar
            onClear={() => setRecNotes("")}
            onSave={() => addHistory()}
            onHistory={() => setShowHistory(true)}
            onPlay={() => onPlaySequence(notesArray)}
          />

          {/* Bottom decorative screws */}
          <div className="notepad-screws">
            <div className="screw"></div>
            <div className="screw"></div>
          </div>
        </div>
      </div>

      {/* Place HistoryDrawer OUTSIDE the notepad card */}
      {showHistory && (
        <HistoryDrawer
          history={history}
          onClose={() => setShowHistory(false)}
          onLoad={(item) => {
            loadHistory(item);
            setShowHistory(false);
          }}
          onPlay={(item) => onPlaySequence(item.trim().split(/\s+/))}
        />
      )}
    </>
  );
}
