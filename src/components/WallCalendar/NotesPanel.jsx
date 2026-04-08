import { Pencil, Check, X, Calendar } from "lucide-react";
import { MAX_CHARS } from "./constants";

export default function NotesPanel({
  rangeSummary,
  noteLabel,
  editing,
  currentNote,
  draft,
  setDraft,
  startEdit,
  saveNote,
  cancelEdit
}) {
  return (
    <>
      {rangeSummary && (
        <div className="wc-range-bar">
          <Calendar size={13} />
          {rangeSummary}
        </div>
      )}

      <div className="wc-notes">
        <div className="wc-notes-row">
          <div className="wc-ruled" />
          <div className="wc-notes-meta">
            <span className="wc-notes-tag">Notes</span>
            <span className="wc-notes-sub">{noteLabel}</span>
          </div>
          <div className="wc-ruled" />
          {!editing ? (
            <button
              className="wc-ibtn"
              onClick={startEdit}
              aria-label="Edit note"
            >
              <Pencil size={12} /> Edit
            </button>
          ) : (
            <div style={{ display: "flex", gap: 6 }}>
              <button
                className="wc-ibtn pri"
                onClick={saveNote}
                aria-label="Save note"
              >
                <Check size={12} /> Save
              </button>
              <button
                className="wc-ibtn"
                onClick={cancelEdit}
                aria-label="Cancel"
              >
                <X size={12} />
              </button>
            </div>
          )}
        </div>

        {editing ? (
          <>
            <textarea
              className="wc-textarea"
              value={draft}
              onChange={(e) => setDraft(e.target.value.slice(0, MAX_CHARS))}
              placeholder={`Add a note for ${noteLabel}\u2026`}
              rows={3}
              autoFocus
            />
            <div
              className={`wc-charcount${
                draft.length > MAX_CHARS * 0.85 ? " warn" : ""
              }`}
            >
              {draft.length} / {MAX_CHARS}
            </div>
          </>
        ) : currentNote ? (
          <blockquote className="wc-note-view">{currentNote}</blockquote>
        ) : (
          <div
            className="wc-note-empty"
            onClick={startEdit}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && startEdit()}
          >
            Click to add a note for {noteLabel}\u2026
          </div>
        )}
      </div>
    </>
  );
}
