import React, { useState } from "react";

function CreateArea(props) {
  const [newNotes, setNewNotes] = useState({
    title: "",
    content: "",
  });

  function handleChange(evt) {
    const { name, value } = evt.target;
    setNewNotes((prevsValue) => ({ ...prevsValue, [name]: value }));
  }

  return (
    <div>
      <form
        onSubmit={(evt) => {
          props.addNote(newNotes);
          setNewNotes(() => ({ title: "", content: "" }));
          evt.preventDefault();
        }}
      >
        <input
          onChange={handleChange}
          name="title"
          placeholder="Title"
          value={newNotes.title}
        />
        <textarea
          onChange={handleChange}
          name="content"
          placeholder="Take a note..."
          rows="3"
          value={newNotes.content}
        />
        <button>Add</button>
      </form>
    </div>
  );
}

export default CreateArea;
