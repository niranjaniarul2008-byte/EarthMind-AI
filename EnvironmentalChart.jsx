import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function EnvironmentalChart({ environmentData }) {

  // Data இல்லையென்றால் chart காட்ட வேண்டாம்
  if (!environmentData) {
    return null;
  }

  const chartData = [
    {
      name: "Energy",
      value: environmentData.energy_usage,
    },
    {
      name: "Water",
      value: environmentData.water_usage,
    },
    {
      name: "Waste",
      value: environmentData.waste_generated,
    },
  ];

  return (
    <div className="chart-container">

      <h2>📈 Environmental Usage</h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Legend />

          <Bar dataKey="value" name="Usage" />

        </BarChart>
      </ResponsiveContainer>

    </div>
  );
}

export default EnvironmentalChart;