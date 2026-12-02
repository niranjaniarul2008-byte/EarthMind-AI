import { useEffect, useState } from "react";
import EnvironmentalForm from "./EnvironmentalForm";
import EnvironmentalHistory from "./EnvironmentalHistory";
import EnvironmentalChart from "./EnvironmentalChart";
import "./App.css";

function Dashboard() {
  const [environmentData, setEnvironmentData] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [history, setHistory] = useState([]);
  const [editData, setEditData] = useState(null);
  // Fetch environmental history
  const fetchHistory = () => {
    fetch("http://127.0.0.1:8000/environment-data")
      .then((response) => response.json())
      .then((data) => {
        setHistory(data.data);
      })
      .catch((error) => {
        console.log("Summary Error:", error);
      });
  };

  // Load data when page opens
  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div className="dashboard">

      <h1>🌍 EarthMind Dashboard</h1>

      {/* Summary Cards */}
      <div className="summary-container">

        <div className="summary-card">
          <h3>📊 Total Records</h3>
          <p>{history.length}</p>
        </div>

        <div className="summary-card">
          <h3>⚡ Average Energy</h3>
          <p>
            {history.length > 0
              ? Math.round(
                  history.reduce(
                    (sum, item) => sum + item.energy_usage,
                    0
                  ) / history.length
                )
              : 0}
          </p>
        </div>

        <div className="summary-card">
          <h3>💧 Average Water</h3>
          <p>
            {history.length > 0
              ? Math.round(
                  history.reduce(
                    (sum, item) => sum + item.water_usage,
                    0
                  ) / history.length
                )
              : 0}
          </p>
        </div>

        <div className="summary-card">
          <h3>🌱 Average Score</h3>
          <p>
            {history.length > 0
              ? Math.round(
                  history.reduce(
                    (sum, item) =>
                      sum + item.sustainability_score,
                    0
                  ) / history.length
                )
              : 0}
          </p>
        </div>

        <div className="summary-card">
          <h3>🗑️ Average Waste</h3>
          <p>
            {history.length > 0
              ? Math.round(
                  history.reduce(
                    (sum, item) =>
                      sum + item.waste_generated,
                    0
                  ) / history.length
                )
              : 0}
          </p>
        </div>

      </div>

      {/* Environmental Form */}
      <EnvironmentalForm
        setEnvironmentData={setEnvironmentData}
        setAnalysis={setAnalysis}
        fetchHistory={fetchHistory}
        editData={editData}
        setEditData={setEditData}
      />

      {/* Environmental History */}
      <EnvironmentalHistory 
       setEditData={setEditData}
      />

      <hr />

      {/* Environmental Analysis */}
      <h2>📊 Environmental Analysis</h2>

      {analysis ? (
        <div className="analysis-container">

          <div className="analysis-card records-card">
            <div className="icon">⚡</div>
            <h3>Energy Status</h3>
            <p>{analysis.energy_status}</p>
          </div>

          <div className="analysis-card water-card">
            <div className="icon">💧</div>
            <h3>Water Status</h3>
            <p>{analysis.water_status}</p>
          </div>

          <div className="analysis-card waste-card">
            <div className="icon">🗑️</div>
            <h3>Waste Status</h3>
            <p>{analysis.waste_status}</p>
          </div>

          <div className="analysis-card score-card">
            <div className="icon">🌱</div>

            <h3>Sustainability Score</h3>

            <p>{analysis.sustainability_score}</p>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${analysis.sustainability_score}%`,
                }}
              ></div>
            </div>
          </div>

          <div className="recommendation">
            💡 <b>Recommendation:</b>
            <p>{analysis.recommendation}</p>
          </div>

        </div>
      ) : (
        <p>Enter environmental data to see the analysis.</p>
      )}

      {/* Environmental Chart */}
      {environmentData && (
        <EnvironmentalChart
          environmentData={environmentData}
        />
      )}

    </div>
  );
}

export default Dashboard;