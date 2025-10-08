import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const data = [
  { name: "Transactions", value: 452, color: "#8b5cf6" }, 
  { name: "Sales", value: 715, color: "#e5e7eb" }, 
  { name: "Payouts", value: 412, color: "#fb923c" }, 
  { name: "Reports", value: 128, color: "#78350f" }, 
];

export default function ActivityChart() {
  return (
    <div className="bg-gray-900 text-white p-6 rounded-2xl shadow-lg w-full sm:w-80">
      <h2 className="text-lg font-semibold mb-4">Activity</h2>

      <div className="flex flex-col items-center">
        <div className="relative w-48 h-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold">+13%</span>
            <span className="text-gray-400 text-sm">Since last week</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-y-2 mt-6 w-full text-sm">
          {data.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center px-2"
            >
              <div className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                ></span>
                <span>{item.name}</span>
              </div>
              <span className="text-gray-400">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
