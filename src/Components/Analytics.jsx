import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { day: 1, value: 0 },
  { day: 5, value: 12000 },
  { day: 10, value: 45000 }, 
  { day: 15, value: 18000 },
  { day: 20, value: 35000 },
  { day: 25, value: 30000 },
  { day: 30, value: 48000 },
];

function AnalyticalAICard() {
  return (
    <div className="bg-[#1e1e25] text-white rounded-3xl p-6 w-full sm:w-80 font-sans shadow-lg">
  
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-lg font-semibold">Analytical AI</h2>
          <p className="text-sm text-gray-400">September 2023</p>
        </div>
        <button className="text-gray-400 hover:text-white text-xl leading-none">⋮</button>
      </div>

      {/* Chart */}
      <div className="w-full h-52">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#3a3a46"
              vertical={false}
            />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#aaa", fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#777", fontSize: 10 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#2c2c34",
                border: "none",
                borderRadius: "10px",
                color: "#fff",
              }}
              cursor={{
                stroke: "rgba(255,255,255,0.2)",
                strokeWidth: 40,
                strokeOpacity: 0.1,
              }}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#8884d8"
              strokeWidth={2}
              dot={(props) => {
                const { cx, cy, index } = props;
                if (index === 2) {
                  return (
                    <circle
                      cx={cx}
                      cy={cy}
                      r={6}
                      stroke="#ffffff"
                      strokeWidth={2}
                      fill="#ff9966"
                    />
                  );
                }
                return <circle cx={cx} cy={cy} r={4} fill="#8884d8" />;
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default AnalyticalAICard;
