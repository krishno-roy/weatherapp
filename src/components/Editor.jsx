import React, { useEffect, useRef, useState } from "react";

export default function Editor({ note, onChange, onCreate, onDelete }) {
  const [local, setLocal] = useState({ title: "", content: "" });
  const timer = useRef(null);

  useEffect(() => {
    if (note) setLocal({ title: note.title, content: note.content });
    else setLocal({ title: "", content: "" });
  }, [note]);

  useEffect(() => {
    const handleKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "n") {
        e.preventDefault();
        onCreate();
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "b") {
        e.preventDefault();
        applyWrap("**");
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [note, local]);

  function scheduleSave(next) {
    setLocal(next);
    if (!note) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      onChange(next);
    }, 600);
  }

  function applyWrap(wrapper) {
    const ta = document.getElementById("editor-textarea");
    if (!ta) return;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const before = local.content.slice(0, start);
    const selected = local.content.slice(start, end);
    const after = local.content.slice(end);
    const newContent = before + wrapper + selected + wrapper + after;
    const newLocal = { ...local, content: newContent };
    setLocal(newLocal);
    onChange(newLocal);
    setTimeout(() => {
      ta.focus();
      ta.selectionStart = start + wrapper.length;
      ta.selectionEnd = end + wrapper.length;
    }, 0);
  }

  if (!note) {
    return (
      <div className="flex-1 p-4 card rounded">
        <div className="text-gray-500">
          Select a note or create a new one to start writing — human-friendly
          editor ✍️
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 card rounded p-4 flex flex-col">
      <div className="flex items-center gap-2 mb-3">
        <input
          value={local.title}
          onChange={(e) => {
            const next = { ...local, title: e.target.value };
            scheduleSave(next);
          }}
          onBlur={() => onChange(local)}
          placeholder="Title"
          className="text-xl font-semibold flex-1 bg-transparent"
        />
        <button
          onClick={() => onDelete(note.id)}
          className="px-2 py-1 rounded border text-red-500"
        >
          Delete
        </button>
      </div>
      <div className="mb-2 flex gap-2">
        <button
          onClick={() => applyWrap("**")}
          className="px-2 py-1 rounded border"
        >
          Bold
        </button>
        <button
          onClick={() => applyWrap("_")}
          className="px-2 py-1 rounded border"
        >
          Italic
        </button>
        <button
          onClick={() => {
            const next = { ...local, content: local.content + "\\n- " };
            scheduleSave(next);
          }}
          className="px-2 py-1 rounded border"
        >
          • List
        </button>
      </div>
      <textarea
        id="editor-textarea"
        value={local.content}
        onChange={(e) => {
          const next = { ...local, content: e.target.value };
          scheduleSave(next);
        }}
        className="flex-1 p-3 rounded  editor-textarea bg-transparent"
        placeholder="Write something... (supports simple markdown helpers)"
      />
      <div className="text-sm text-gray-400 mt-2">
        Auto-saves as you type — Krishno
      </div>
    </div>
  );
}
