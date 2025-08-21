import React, { useState } from "react";
import Header from "./Header";
import CreateArea from "./CreateArea";
import Footer from "./Footer";
import Note from "./Note";

function App() {
  const [notes, setNotes] = useState([]);

  function addNote(note) {
    setNotes((prevsNotes) => {
      return [...prevsNotes, note];
    });
  }

  function deleteNote(noteId) {
    setNotes((prevsNotes) => {
      return prevsNotes.filter((note, index) => index !== noteId);
    });
  }

  return (
    <div>
      <Header />
      <CreateArea addNote={addNote} />
      {notes.map((note, index) => (
        <Note
          key={index}
          id={index}
          title={note.title}
          content={note.content}
          deleteNote={deleteNote}
        />
      ))}
      <Footer />
    </div>
  );
}

export default App;
