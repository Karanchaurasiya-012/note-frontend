import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";

function NoteView() {
  const { shareId } = useParams();
  const [note, setNote] = useState(null);
  const [error, setError] = useState("");

  // Fetch note by shareId
  useEffect(() => {
    api.get(`/share/${shareId}`)
      .then((res) => setNote(res.data))
      .catch(() => setError("Note not found or deleted."));
  }, [shareId]);

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  if (!note) {
    return <p>Loading note...</p>;
  }

  return (
    <div>
      <h2>{note.title}</h2>
      <p>{note.content}</p>
      <p>
        🔗 Share URL:{" "}
        <a href={`/share/${note.shareId}`}>
          {window.location.origin}/share/{note.shareId}
        </a>
      </p>
    </div>
  );
}

export default NoteView;
