import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api";

function NoteForm() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();

  // Agar edit mode hai, note fetch karo
  useEffect(() => {
    if (id) {
      api.get(`/${id}`)
        .then((res) => {
          setTitle(res.data.title);
          setContent(res.data.content);
        })
        .catch((err) => console.error("Error fetching note:", err));
    }
  }, [id]);

  // Form submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    const noteData = { title, content };

    try {
      if (id) {
        // Update note
        await api.put(`/${id}`, noteData);
      } else {
        // Create note
        await api.post("", noteData); // already /api/notes baseURL
      }
      navigate("/"); // redirect to list page
    } catch (error) {
      console.error("Error saving note:", error);
    }
  };

  return (
    <div>
      <h2>{id ? "Edit Note" : "Create Note"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <br />
        <textarea
          placeholder="Enter content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
        <br />
        <button type="submit">{id ? "Update" : "Create"}</button>
      </form>
    </div>
  );
}

export default NoteForm;
