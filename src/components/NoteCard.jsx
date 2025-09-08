import React from "react";

function timeAgo(ts) {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return `${s}s`;
  if (s < 3600) return `${Math.floor(s / 60)}m`;
  if (s < 86400) return `${Math.floor(s / 3600)}h`;
  return `${Math.floor(s / 86400)}d`;
}

export default function NoteCard({
  note,
  selected,
  onSelect,
  onDelete,
  onTogglePin,
}) {
  return (
    <div
      onClick={onSelect}
      className={`p-3 mb-2 rounded cursor-pointer hover:shadow ${
        selected ? "ring-2 ring-gray-300" : "card"
      }`}
    >
      <div className="flex justify-between items-start">
        <div>
          <div className="font-semibold">{note.title || "Untitled"}</div>
          <div className="text-sm text-gray-500 overflow-hidden max-h-12 mt-1">
            {note.content || "—"}
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onTogglePin();
            }}
            aria-label="Pin note"
            className="text-sm"
          >
            📌
          </button>
          <div className="text-xs text-gray-400">{timeAgo(note.updatedAt)}</div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="text-xs text-red-500"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
