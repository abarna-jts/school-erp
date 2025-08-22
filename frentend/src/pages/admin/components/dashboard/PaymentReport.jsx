import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Legend,
  Tooltip,
  Title,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Legend,
  Tooltip,
  Title
);

const ChartComponent = () => {
  const data = {
    labels: [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ],
    datasets: [
      {
        label: "2024 Payments",
        data: [1200, 900, 1500, 1300, 1100, 1800, 2000, 1700, 1600, 1900, 2100, 2200],
        borderColor: "#3f51b5",
        backgroundColor: "rgba(63, 81, 181, 0.2)",
        tension: 0.4,
      },
      {
        label: "2025 Payments",
        data: [1300, 950, 1600, 1400, 1250, 1900, 2100, 1800, 1700, 2000, 2300, 2400],
        borderColor: "#f50057",
        backgroundColor: "rgba(245, 0, 87, 0.2)",
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Monthly Payment Report (2024 vs 2025)" },
    },
  };

  return <Line  data={data} options={options} />;
};

export default ChartComponent;
