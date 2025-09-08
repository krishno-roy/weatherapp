import React from "react";
import NoteCard from "./NoteCard";

export default function NoteList({
  notes,
  selectedId,
  onSelect,
  onDelete,
  onTogglePin,
}) {
  return (
    <div className="w-75  rounded p-2 overflow-auto">
      {notes.length === 0 ? (
        <div className="p-4 text-center text-gray-500">
          No notes yet — create your first note.
        </div>
      ) : (
        notes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            selected={note.id === selectedId}
            onSelect={() => onSelect(note.id)}
            onDelete={() => onDelete(note.id)}
            onTogglePin={() => onTogglePin(note.id)}
          />
        ))
      )}
    </div>
  );
}
