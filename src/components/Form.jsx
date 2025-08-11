export default function Form({ formData, handleChange, handleSubmit, editIndex }) {
  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded shadow-md w-full max-w-md"
    >
      <h2 className="text-xl font-bold mb-4">
        {editIndex !== null ? "Edit Entry" : "Add Entry"}
      </h2>

      <input
        type="text"
        placeholder="Name"
        value={formData.name}
        onChange={(e) => handleChange("name", e.target.value)}
        className="border w-full p-2 rounded mb-2"
      />

      <input
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={(e) => handleChange("email", e.target.value)}
        className="border w-full p-2 rounded mb-2"
      />

      <button
        type="submit"
        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
      >
        {editIndex !== null ? "Update" : "Add"}
      </button>
    </form>
  );
}

