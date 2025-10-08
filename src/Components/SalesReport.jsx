import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ChevronDown } from "lucide-react";

const data = [
  { day: "Sun", sales: 12000 },
  { day: "Mon", sales: 4000 },
  { day: "Tue", sales: 10000 },
  { day: "Wed", sales: 8000 },
  { day: "Thu", sales: 15000 },
  { day: "Fri", sales: 5000 },
  { day: "Sat", sales: 11000 },
];

function SalesReport() {
  return (
    <div className="bg-[#1e1e25] text-white rounded-3xl p-6 w-full sm:w-80 font-sans shadow-lg">

      <div className="flex justify-between items-center mb-3">
        <h2 className="text-xl font-semibold">Sales Report</h2>
        <button className="flex items-center gap-1 text-gray-300 hover:text-white text-sm">
          Week <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      <div className="flex gap-4 mb-4 text-sm ">
        <button className="text-white">
          Earnings
        </button>
        <button className="text-gray-400 hover:text-white">Payments</button>
      </div>

      <div className="w-full h-48">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            barSize={8}            
            barCategoryGap="25%"     
          >
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#aaa", fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#888", fontSize: 10 }}
            />
            <Tooltip
              cursor={{ fill: "rgba(255,255,255,0.1)" }}
              contentStyle={{
                backgroundColor: "#2c2c34",
                border: "none",
                borderRadius: "10px",
                color: "#fff",
              }}
            />
            <Bar
              dataKey="sales"
              radius={[10, 10, 0, 0]}
              fill="#ffa366"
              activeBar={{ fill: "#ff9966" }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default SalesReport;
