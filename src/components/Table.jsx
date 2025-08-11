export default function Table({ entries, deleteEntry, startEdit }) {
  return (
    <div>
      {entries.length === 0 ? (
        <p className="text-gray-500 text-center">No entries yet.</p>
      ) : (
        <table className="border w-full bg-white rounded shadow-md">
          <thead>
            <tr className="bg-gray-200">
              <th className="border px-4 py-2">Name</th>
              <th className="border px-4 py-2">Email</th>
              <th className="border px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry, index) => (
              <tr key={index}>
                <td className="border px-4 py-2">{entry.name}</td>
                <td className="border px-4 py-2">{entry.email}</td>
                <td className="border px-4 py-2">
                  <button
                    onClick={() => startEdit(index)}
                    className="bg-blue-500 text-white px-3 py-1 rounded mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteEntry(index)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
