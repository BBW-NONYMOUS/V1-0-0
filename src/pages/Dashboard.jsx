import React from "react";
import {
  Bar,
  Doughnut,
} from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  // 🔹 Mock Data
  const salesData = [5000, 8000, 6000, 10000, 12000, 9000, 15000];
  const buyData = [3000, 4000, 3500, 7000, 8000, 6000, 10000];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];

  const ratingsData = {
    labels: ["5 Stars", "4 Stars", "3 Stars", "2 Stars", "1 Star"],
    datasets: [
      {
        label: "Ratings",
        data: [65, 20, 10, 3, 2],
        backgroundColor: [
          "#22c55e",
          "#3b82f6",
          "#eab308",
          "#f97316",
          "#ef4444",
        ],
        borderWidth: 1,
      },
    ],
  };

  const salesChartData = {
    labels: months,
    datasets: [
      {
        label: "Sales (₱)",
        data: salesData,
        backgroundColor: "#3b82f6",
        borderRadius: 6,
      },
      {
        label: "Purchases (₱)",
        data: buyData,
        backgroundColor: "#22c55e",
        borderRadius: 6,
      },
    ],
  };

  const salesChartOptions = {
    responsive: true,
    plugins: {
      legend: { position: "bottom" },
      title: {
        display: true,
        text: "Monthly Sales vs Purchases",
      },
    },
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 md:p-8">
      {/* Header */}
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Dashboard Overview</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition">
          <h3 className="text-gray-500 text-sm">Total Sales</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">₱62,000</p>
          <p className="text-sm text-gray-400">+12% from last month</p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition">
          <h3 className="text-gray-500 text-sm">Total Purchases</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">₱38,000</p>
          <p className="text-sm text-gray-400">+8% from last month</p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition">
          <h3 className="text-gray-500 text-sm">Active Buyers</h3>
          <p className="text-3xl font-bold text-purple-600 mt-2">1,240</p>
          <p className="text-sm text-gray-400">+5% active this week</p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition">
          <h3 className="text-gray-500 text-sm">Average Rating</h3>
          <p className="text-3xl font-bold text-yellow-500 mt-2">4.6⭐</p>
          <p className="text-sm text-gray-400">based on 4,000 reviews</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <div className="bg-white shadow-lg rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">
            Sales vs Purchases
          </h2>
          <Bar data={salesChartData} options={salesChartOptions} />
        </div>

        {/* Doughnut Chart */}
        <div className="bg-white shadow-lg rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">
            Product Ratings Distribution
          </h2>
          <div className="w-64 sm:w-80 mx-auto">
            <Doughnut data={ratingsData} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
