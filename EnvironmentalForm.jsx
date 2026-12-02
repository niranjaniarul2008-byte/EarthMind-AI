import { useEffect, useState } from "react";

function EnvironmentalForm({
  setEnvironmentData,
  setAnalysis,
  fetchHistory,
  editData,
  setEditData,
}) {
  const [location, setLocation] = useState("");
  const [energy, setEnergy] = useState("");
  const [water, setWater] = useState("");
  const [waste, setWaste] = useState("");
  const [temperature, setTemperature] = useState("");

  // Edit button click செய்த record-ஐ form-ல் load செய்யும்
  useEffect(() => {
    if (editData) {
      setLocation(editData.location || "");
      setEnergy(editData.energy_usage || "");
      setWater(editData.water_usage || "");
      setWaste(editData.waste_generated || "");
      setTemperature(editData.temperature || "");
    }
  }, [editData]);

  const clearForm = () => {
    setLocation("");
    setEnergy("");
    setWater("");
    setWaste("");
    setTemperature("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // UPDATE
    if (editData) {
      const response = await fetch(
        `http://127.0.0.1:8000/environment-data/${editData.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            user_id: 1,
            location,
            energy_usage: Number(energy),
            water_usage: Number(water),
            waste_generated: Number(waste),
            temperature: Number(temperature),
          }),
        }
      );

      const data = await response.json();

      console.log("UPDATE RESPONSE:", data);

      setEditData(null);
      clearForm();
      fetchHistory();

      return;
    }

    // NEW DATA
    const response = await fetch(
      "http://127.0.0.1:8000/environment-data",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: 1,
          location,
          energy_usage: Number(energy),
          water_usage: Number(water),
          waste_generated: Number(waste),
          temperature: Number(temperature),
        }),
      }
    );

    const data = await response.json();

    console.log("FULL RESPONSE:", data);

    setEnvironmentData(data.data);
    setAnalysis(data.analysis);

    fetchHistory();
    clearForm();
  };

  return (
    <div>
      <h2>🌱 Environmental Data</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <input
          placeholder="Energy Usage"
          value={energy}
          onChange={(e) => setEnergy(e.target.value)}
        />

        <input
          placeholder="Water Usage"
          value={water}
          onChange={(e) => setWater(e.target.value)}
        />

        <input
          placeholder="Waste Generated"
          value={waste}
          onChange={(e) => setWaste(e.target.value)}
        />

        <input
          placeholder="Temperature"
          value={temperature}
          onChange={(e) => setTemperature(e.target.value)}
        />

        <button type="submit">
          {editData
            ? "✏️ Update Environmental Data"
            : "Save Environmental Data"}
        </button>

        {editData && (
          <button
            type="button"
            onClick={() => {
              setEditData(null);
              clearForm();
            }}
          >
            ❌ Cancel
          </button>
        )}
      </form>
    </div>
  );
}

export default EnvironmentalForm;