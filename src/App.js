import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NoteList from "./components/NoteList";
import NoteForm from "./components/NoteForm";
import NoteView from "./components/NoteView";

function App() {
  return (
    <Router>
      <div style={{ padding: "20px" }}>
        <h1>📝 Notes App</h1>
        <Routes>
          {/* Home - list all notes */}
          <Route path="/" element={<NoteList />} />

          {/* Create new note */}
          <Route path="/create" element={<NoteForm />} />

          {/* Edit note */}
          <Route path="/edit/:id" element={<NoteForm />} />

          {/* View shared note */}
          <Route path="/share/:shareId" element={<NoteView />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
