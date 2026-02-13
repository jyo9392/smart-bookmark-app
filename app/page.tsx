"use client";
import { useState } from "react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [bookmarks, setBookmarks] = useState<string[]>([]);

  const addBookmark = () => {
    if (url.trim() !== "") {
      setBookmarks([...bookmarks, url]);
      setUrl("");
    }
  };

  const deleteBookmark = (index: number) => {
    const updated = bookmarks.filter((_, i) => i !== index);
    setBookmarks(updated);
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Smart Bookmark App</h1>

      <input
        type="text"
        placeholder="Enter website URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{ padding: "10px", width: "300px", marginRight: "10px" }}
      />

      <button onClick={addBookmark} style={{ padding: "10px" }}>
        Add
      </button>

      <ul style={{ marginTop: "20px" }}>
        {bookmarks.map((bookmark, index) => (
          <li key={index}>
            <a href={bookmark} target="_blank">{bookmark}</a>
            <button
              onClick={() => deleteBookmark(index)}
              style={{ marginLeft: "10px" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
