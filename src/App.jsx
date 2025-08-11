import { useState } from "react";
import Form from "./components/Form";
import Table from "./components/Table";

export default function App() {
  const [entries, setEntries] = useState([]);
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [editIndex, setEditIndex] = useState(null);

  // Handle form input changes
  const handleChange = (key, value) => {
    setFormData({ ...formData, [key]: value });
  };

  // Add or update entry
  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.name.trim() === "" || formData.email.trim() === "") {
      alert("Please fill in both fields");
      return;
    }

    if (editIndex !== null) {
      // Editing existing entry
      const updated = [...entries];
      updated[editIndex] = formData;
      setEntries(updated);
      setEditIndex(null);
    } else {
      // Adding new entry
      setEntries([...entries, formData]);
    }

    // Reset form
    setFormData({ name: "", email: "" });
  };

  // Delete entry
  const deleteEntry = (index) => {
    const updated = entries.filter((_, i) => i !== index);
    setEntries(updated);
  };

  // Start editing
  const startEdit = (index) => {
    setFormData(entries[index]);
    setEditIndex(index);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <Form
        formData={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        editIndex={editIndex}
      />
      <div className="mt-6 w-full max-w-md">
        <Table entries={entries} deleteEntry={deleteEntry} startEdit={startEdit} />
      </div>
    </div>
  );
}
