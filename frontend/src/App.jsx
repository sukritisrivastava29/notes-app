import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  async function fetchNotes() {
    const res = await fetch("http://localhost:8000/notes");
    const data = await res.json();
    setNotes(data);
  }

  useEffect(() => {
    fetchNotes();
  }, []);

  async function createNote() {
    if (!title || !content) return;

    await fetch("http://localhost:8000/notes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        content,
      }),
    });

    setTitle("");
    setContent("");

    fetchNotes();
  }

  async function deleteNote(id) {
    await fetch(`http://localhost:8000/notes/${id}`, {
      method: "DELETE",
    });

    fetchNotes();
  }

  return (
    <div className="container">
      <h1>Notes App</h1>

      <div className="form">
        <input
          className="input"
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="textarea"
          placeholder="Enter content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button onClick={createNote}>
          Add Note
        </button>
      </div>

      <div className="notes">
  {notes.length === 0 ? (
    <p>No notes yet. Create your first note!</p>
  ) : (
    notes.map((note) => (
      <div className="card" key={note._id}>
        <h3>{note.title}</h3>
        <p>{note.content}</p>

        <button onClick={() => deleteNote(note._id)}>
          Delete
        </button>
      </div>
    ))
  )}
</div>
    </div>
  );
}

export default App;