import React from "react";

export default function Header({ query, setQuery, onCreate }) {
  return (
    <header className="p-4  flex items-center gap-4 card">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search notes..."
        className="flex-1 p-2 rounded border"
        aria-label="Search notes"
      />
      <button onClick={onCreate} className="py-2 px-3 rounded border">
        New
      </button>
    </header>
  );
}
