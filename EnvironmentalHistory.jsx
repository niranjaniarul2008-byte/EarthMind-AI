import { useEffect, useState } from "react";

function EnvironmentalHistory({ setEditData }) {
  const [history, setHistory] = useState([]);

  const fetchHistory = () => {
    fetch("http://127.0.0.1:8000/environment-data")
      .then((response) => response.json())
      .then((data) => {
        setHistory(data.data);
      })
      .catch((error) => {
        console.log("History Error:", error);
      });
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const deleteRecord = (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) {
      return;
    }

    fetch(`http://127.0.0.1:8000/environment-data/${id}`, {
      method: "DELETE",
    })
      .then((response) => response.json())
      .then(() => {
        fetchHistory();
      })
      .catch((error) => {
        console.log("Delete Error:", error);
      });
  };

  return (
    <div className="history-section">
      <h2>📊 Environmental History</h2>

      {history.length === 0 ? (
        <p>No environmental data found.</p>
      ) : (
        <div className="table-container">
          <table className="environment-table">
            <thead>
              <tr>
                <th>Location</th>
                <th>Energy</th>
                <th>Water</th>
                <th>Waste</th>
                <th>Score</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {history.map((item) => (
                <tr key={item.id}>
                  <td>{item.location}</td>
                  <td>{item.energy_usage}</td>
                  <td>{item.water_usage}</td>
                  <td>{item.waste_generated}</td>

                  <td>
                    <span className="score-badge">
                      {item.sustainability_score}
                    </span>
                  </td>

                  <td>
                    {item.created_at
                      ? new Date(item.created_at).toLocaleDateString()
                      : "N/A"}
                  </td>

                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => setEditData(item)}
                    >
                      ✏️ Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteRecord(item.id)}
                    >
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default EnvironmentalHistory;