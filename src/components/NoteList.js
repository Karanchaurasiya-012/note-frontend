import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

function NoteList() {
  const [notes, setNotes] = useState([]);

  // Fetch all notes
  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const response = await api.get(""); // GET /api/notes
      setNotes(response.data);
    } catch (error) {
      console.error("Error fetching notes:", error);
    }
  };

  // Delete note
  const deleteNote = async (id) => {
    try {
      await api.delete(`/${id}`);
      setNotes(notes.filter((note) => note.id !== id)); // UI update
    } catch (error) {
      console.error("Error deleting note:", error);
    }
  };

  return (
    <div>
      <Link to="/create">
        <button>➕ Create Note</button>
      </Link>
      <h2>All Notes</h2>
      {notes.length === 0 ? (
        <p>No notes found. Create one!</p>
      ) : (
        <ul>
          {notes.map((note) => (
            <li key={note.id}>
              <h3>{note.title}</h3>
              <p>{note.content}</p>
              <Link to={`/edit/${note.id}`}>
                <button>Edit</button>
              </Link>
              <button onClick={() => deleteNote(note.id)}>Delete</button>
              <Link to={`/share/${note.shareId}`}>
                <button>Share</button>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default NoteList;
