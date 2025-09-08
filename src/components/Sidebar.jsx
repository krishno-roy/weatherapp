import React from "react";

export default function Sidebar({ onCreate, theme, setTheme }) {
  return (
    <aside className="w-64  p-4 flex flex-col gap-4 card">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Notes</h1>
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label="Toggle theme"
          className="px-2 py-1 rounded-md border"
        >
          {theme === "dark" ? "🌙" : "☀️"}
        </button>
      </div>
      <button
        onClick={onCreate}
        className="w-full py-2 rounded-md bg-sky-500 text-white"
      >
        New Note
      </button>
      
      <div className="mt-auto text-xs text-gray-400">
        Made with ♥ — Krishno Roy
      </div>
    </aside>
  );
}
