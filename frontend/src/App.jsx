import { useEffect, useState } from "react";

import API from "./services/api";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  BarChart,
  Bar
} from "recharts";

import {
  FaBug,
  FaCodeBranch,
  FaRocket,
  FaClock,
  FaGitAlt,
  FaUsers,
  FaBrain,
  FaChartLine,
  FaServer
} from "react-icons/fa";

function App() {

  const [metrics, setMetrics] = useState({});
  const [chartData, setChartData] = useState([]);
  const [insights, setInsights] = useState([]);
  const [bugData, setBugData] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [recommendations, setRecommendations] = useState([]);

  // Filters
  const [serviceFilter, setServiceFilter] = useState("all");

  const COLORS = [
    "#ef4444",
    "#f59e0b",
    "#10b981",
    "#3b82f6"
  ];

  useEffect(() => {

    // KPI Metrics
    API.get("/metrics")
      .then((res) => {
        setMetrics(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

    // Cycle Time Chart
    API.get("/cycle-time-chart")
      .then((res) => {
        setChartData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

    // AI Insights
    API.get("/ai-insights")
      .then((res) => {
        setInsights(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

    // Bug Severity
    API.get("/bug-severity")
      .then((res) => {
        setBugData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

    // Developer Leaderboard
    API.get("/developer-leaderboard")
      .then((res) => {
        setLeaderboard(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

    // AI Recommendations
    API.get("/ai-recommendations")
      .then((res) => {
        setRecommendations(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, []);

  // Filtered Leaderboard
  const filteredLeaderboard = leaderboard.filter((dev) => {

    if (serviceFilter === "all") {
      return true;
    }

    return dev.service_type === serviceFilter;
  });

  return (

    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-100 p-10">

      {/* HEADER */}

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-10">

        <div>

          <div className="flex items-center gap-4">

            <FaChartLine className="text-5xl text-blue-700" />

            <div>

              <h1 className="text-5xl font-extrabold text-blue-700">
                DevPulse AI Dashboard
              </h1>

              <p className="text-gray-600 mt-2 text-lg">
                AI-Powered Developer Productivity Intelligence Platform
              </p>

            </div>

          </div>

        </div>


        {/* FILTERS */}

        <div className="flex gap-4 mt-6 lg:mt-0">

          <select
            className="p-3 rounded-xl border border-gray-300 shadow bg-white"
            value={serviceFilter}
            onChange={(e) => setServiceFilter(e.target.value)}
          >

            <option value="all">
              All Teams
            </option>

            <option value="backend">
              Backend
            </option>

            <option value="frontend">
              Frontend
            </option>

          </select>

        </div>

      </div>


      {/* KPI CARDS */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

        {/* Cycle Time */}

        <div className="bg-white p-6 rounded-3xl shadow-lg hover:scale-105 hover:shadow-2xl transition duration-300">

          <div className="flex items-center justify-between">

            <h2 className="text-xl font-semibold">
              Avg Cycle Time
            </h2>

            <FaClock className="text-blue-600 text-3xl" />

          </div>

          <p className="text-4xl mt-6 font-bold text-blue-600">
            {metrics.avg_cycle_time} days
          </p>

        </div>


        {/* Lead Time */}

        <div className="bg-white p-6 rounded-3xl shadow-lg hover:scale-105 hover:shadow-2xl transition duration-300">

          <div className="flex items-center justify-between">

            <h2 className="text-xl font-semibold">
              Avg Lead Time
            </h2>

            <FaRocket className="text-green-600 text-3xl" />

          </div>

          <p className="text-4xl mt-6 font-bold text-green-600">
            {metrics.avg_lead_time} days
          </p>

        </div>


        {/* Deployment */}

        <div className="bg-white p-6 rounded-3xl shadow-lg hover:scale-105 hover:shadow-2xl transition duration-300">

          <div className="flex items-center justify-between">

            <h2 className="text-xl font-semibold">
              Deployment Frequency
            </h2>

            <FaCodeBranch className="text-purple-600 text-3xl" />

          </div>

          <p className="text-4xl mt-6 font-bold text-purple-600">
            {metrics.deployment_frequency}
          </p>

        </div>


        {/* Bugs */}

        <div className="bg-white p-6 rounded-3xl shadow-lg hover:scale-105 hover:shadow-2xl transition duration-300">

          <div className="flex items-center justify-between">

            <h2 className="text-xl font-semibold">
              Total Bugs
            </h2>

            <FaBug className="text-red-600 text-3xl" />

          </div>

          <p className="text-4xl mt-6 font-bold text-red-600">
            {metrics.total_bugs}
          </p>

        </div>


        {/* PR Merge */}

        <div className="bg-white p-6 rounded-3xl shadow-lg hover:scale-105 hover:shadow-2xl transition duration-300">

          <div className="flex items-center justify-between">

            <h2 className="text-xl font-semibold">
              Avg PR Merge Time
            </h2>

            <FaGitAlt className="text-orange-500 text-3xl" />

          </div>

          <p className="text-4xl mt-6 font-bold text-orange-500">
            {metrics.avg_pr_merge_time} hrs
          </p>

        </div>


        {/* Productivity */}

        <div className="bg-white p-6 rounded-3xl shadow-lg hover:scale-105 hover:shadow-2xl transition duration-300">

          <div className="flex items-center justify-between">

            <h2 className="text-xl font-semibold">
              Productivity Health
            </h2>

            <FaBrain className="text-pink-500 text-3xl" />

          </div>

          <p className="text-4xl mt-6 font-bold text-pink-500">
            92%
          </p>

        </div>

      </div>


      {/* ANALYTICS GRID */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mt-10">

        {/* Cycle Time Trend */}

        <div className="bg-white p-8 rounded-3xl shadow-lg">

          <div className="flex items-center gap-3 mb-6">

            <FaChartLine className="text-blue-700 text-3xl" />

            <h2 className="text-3xl font-bold text-blue-700">
              Monthly Cycle Time Trend
            </h2>

          </div>

          <ResponsiveContainer width="100%" height={320}>

            <LineChart data={chartData}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="month_done" />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="cycle_time_days"
                stroke="#2563eb"
                strokeWidth={4}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>


        {/* Bug Severity */}

        <div className="bg-white p-8 rounded-3xl shadow-lg">

          <div className="flex items-center gap-3 mb-6">

            <FaBug className="text-red-500 text-3xl" />

            <h2 className="text-3xl font-bold text-red-500">
              Bug Severity Distribution
            </h2>

          </div>

          <ResponsiveContainer width="100%" height={320}>

            <PieChart>

              <Pie
                data={bugData}
                dataKey="count"
                nameKey="severity"
                outerRadius={110}
                label
              >

                {bugData.map((entry, index) => (

                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />

                ))}

              </Pie>

              <Tooltip />

              <Legend />

            </PieChart>

          </ResponsiveContainer>

        </div>

      </div>


      {/* BAR CHART */}

      <div className="bg-white mt-10 p-8 rounded-3xl shadow-lg">

        <div className="flex items-center gap-3 mb-6">

          <FaServer className="text-green-600 text-3xl" />

          <h2 className="text-3xl font-bold text-green-600">
            Developer Performance Analytics
          </h2>

        </div>

        <ResponsiveContainer width="100%" height={350}>

          <BarChart data={filteredLeaderboard}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="developer_name" />

            <YAxis />

            <Tooltip />

            <Legend />

            <Bar
              dataKey="performance_score"
              fill="#3b82f6"
              radius={[10, 10, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>


      {/* AI INSIGHTS */}

      <div className="bg-white mt-10 p-8 rounded-3xl shadow-lg">

        <div className="flex items-center gap-3 mb-6">

          <FaBrain className="text-blue-700 text-3xl" />

          <h2 className="text-3xl font-bold text-blue-700">
            AI Productivity Insights
          </h2>

        </div>

        <div className="space-y-4">

          {insights.map((item, index) => (

            <div
              key={index}
              className="bg-blue-50 p-5 rounded-2xl border border-blue-200 hover:shadow-md transition"
            >

              <p className="text-gray-700 text-lg">
                {item}
              </p>

            </div>

          ))}

        </div>

      </div>


      {/* AI RECOMMENDATIONS */}

      <div className="bg-white mt-10 p-8 rounded-3xl shadow-lg">

        <div className="flex items-center gap-3 mb-6">

          <FaBrain className="text-pink-500 text-3xl" />

          <h2 className="text-3xl font-bold text-pink-500">
            AI Recommendations
          </h2>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {recommendations.map((item, index) => (

            <div
              key={index}
              className="bg-pink-50 border border-pink-200 rounded-2xl p-5 hover:shadow-lg transition"
            >

              <p className="text-gray-700 text-lg">
                {item}
              </p>

            </div>

          ))}

        </div>

      </div>


      {/* LEADERBOARD */}

      <div className="bg-white mt-10 p-8 rounded-3xl shadow-lg overflow-x-auto">

        <div className="flex items-center gap-3 mb-6">

          <FaUsers className="text-purple-700 text-3xl" />

          <h2 className="text-3xl font-bold text-purple-700">
            Developer Productivity Leaderboard
          </h2>

        </div>

        <table className="w-full border-collapse">

          <thead>

            <tr className="bg-gray-100 text-gray-700">

              <th className="p-4 text-left">
                Developer
              </th>

              <th className="p-4 text-left">
                Service
              </th>

              <th className="p-4 text-left">
                Cycle Time
              </th>

              <th className="p-4 text-left">
                PRs
              </th>

              <th className="p-4 text-left">
                Bugs
              </th>

              <th className="p-4 text-left">
                Performance
              </th>

            </tr>

          </thead>

          <tbody>

            {filteredLeaderboard.map((dev, index) => (

              <tr
                key={index}
                className="border-b hover:bg-blue-50 transition"
              >

                <td className="p-4 font-medium">
                  {dev.developer_name}
                </td>

                <td className="p-4 capitalize">
                  {dev.service_type}
                </td>

                <td className="p-4">
                  {Number(dev.cycle_time_days).toFixed(2)}
                </td>

                <td className="p-4">
                  {dev.total_prs}
                </td>

                <td className="p-4">
                  {dev.bug_count}
                </td>

                <td className="p-4 font-bold text-blue-600">
                  {dev.performance_score}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default App;