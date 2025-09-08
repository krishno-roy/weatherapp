import React, { useEffect, useState, useMemo } from "react";

import Header from "./components/Header";
import NoteList from "./components/NoteList";
import Editor from "./components/Editor";
import Sidebar from "./components/Sidebar";
import { useLocalStorage } from "./hooks/useLocalStorage";

export default function App() {
  const [notes, setNotes] = useLocalStorage("hn:notes", []);
  const [selectedId, setSelectedId] = useState(null);
  const [query, setQuery] = useState("");
  const [theme, setTheme] = useLocalStorage("hn:theme", "dark");
  const [sidebarOpen, setSidebarOpen] = useState(false); // ✅ sidebar toggle for mobile

  useEffect(() => {
    if (!selectedId && notes.length) setSelectedId(notes[0].id);
  }, [notes]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  function createNote() {
    const id = Date.now().toString();
    const newNote = {
      id,
      title: "Untitled",
      content: "",
      pinned: false,
      tags: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setNotes([newNote, ...notes]);
    setSelectedId(id);
  }

  function updateNote(id, patch) {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, ...patch, updatedAt: Date.now() } : n
      )
    );
  }

  function deleteNote(id) {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    if (selectedId === id) {
      setSelectedId((prev) => {
        const next = notes.find((n) => n.id !== id);
        return next ? next.id : null;
      });
    }
  }

  function togglePin(id) {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, pinned: !n.pinned, updatedAt: Date.now() } : n
      )
    );
  }

  const visibleNotes = useMemo(() => {
    const q = query.trim().toLowerCase();
    let filtered = notes.filter(
      (n) =>
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.content.toLowerCase().includes(q) ||
        (n.tags || []).some((t) => t.toLowerCase().includes(q))
    );
    filtered.sort((a, b) => {
      if (a.pinned === b.pinned) return b.updatedAt - a.updatedAt;
      return a.pinned ? -1 : 1;
    });
    return filtered;
  }, [notes, query]);

  const selectedNote = notes.find((n) => n.id === selectedId) || null;

  return (
    <div className="min-h-screen flex bg-gray-900 text-gray-200 transition-colors duration-300">
      {/* Sidebar - responsive */}
      <div
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-gray-800 p-4 transform transition-transform duration-300 md:static md:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar onCreate={createNote} theme={theme} setTheme={setTheme} />
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header with toggle button for mobile */}
        <Header
          query={query}
          setQuery={setQuery}
          onCreate={createNote}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} // ✅ toggle sidebar
        />

        {/* Content area */}
        <div className="flex flex-1 flex-col md:flex-row gap-4 p-4">
          {/* Note List */}
          <div className="w-full md:w-1/3 bg-gray-800 rounded-2xl shadow-md flex flex-col">
            <div className="flex-1 overflow-y-auto p-3">
              <NoteList
                notes={visibleNotes}
                selectedId={selectedId}
                onSelect={setSelectedId}
                onDelete={deleteNote}
                onTogglePin={togglePin}
              />
            </div>
          </div>

          {/* Editor */}
          <div className="flex-1 bg-gray-800 rounded-2xl shadow-md p-4 flex flex-col overflow-y-auto">
            <Editor
              note={selectedNote}
              onChange={(patch) =>
                selectedNote && updateNote(selectedNote.id, patch)
              }
              onCreate={createNote}
              onDelete={deleteNote}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
