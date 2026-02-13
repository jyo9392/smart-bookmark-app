"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [bookmarks, setBookmarks] = useState<string[]>([]);

  // Load bookmarks from browser storage when app starts
  useEffect(() => {
    const saved = localStorage.getItem("bookmarks");
    if (saved) setBookmarks(JSON.parse(saved));
  }, []);

  // Save bookmarks to browser storage whenever they change
  useEffect(() => {
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);

  const addBookmark = () => {
    if (url) {
      setBookmarks([...bookmarks, url]);
      setUrl("");
    }
  };

  const deleteBookmark = (index: number) => {
    const newBookmarks = bookmarks.filter((_, i) => i !== index);
    setBookmarks(newBookmarks);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Smart Bookmark App 🚀</h1>
      <input
        type="text"
        placeholder="Enter website URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{ marginRight: "10px", padding: "5px", width: "300px" }}
      />
      <button onClick={addBookmark}>Add</button>

      <ul style={{ marginTop: "20px" }}>
        {bookmarks.map((b, i) => (
          <li key={i} style={{ marginBottom: "10px" }}>
            <a href={b} target="_blank" rel="noopener noreferrer">{b}</a>
            <button onClick={() => deleteBookmark(i)} style={{ marginLeft: "10px" }}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
