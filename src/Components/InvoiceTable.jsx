import React from "react";
import { SlidersHorizontal, Download } from "lucide-react";

const invoices = [
  {
    name: "Arlene McCoy",
    date: "31 Aug 2023",
    amount: "$3,230.2",
    productId: "001423",
    status: "Paid",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Jacob Jones",
    date: "30 Aug 2023",
    amount: "$5,630.5",
    productId: "004533",
    status: "Unpaid",
    avatar: "https://randomuser.me/api/portraits/men/46.jpg",
  },
  {
    name: "Ralph Edwards",
    date: "29 Aug 2023",
    amount: "$3,082.2",
    productId: "001515",
    status: "Paid",
    avatar: "https://randomuser.me/api/portraits/men/54.jpg",
  },
];

function InvoiceTable() {
  return (
    <div className="bg-[#1e1e25] text-white rounded-3xl p-4 sm:p-6 md:p-8 shadow-lg w-full mx-auto font-sans max-w-[1400px] lg:w-[600px]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5 gap-2">
        <div>
          <h2 className="text-lg sm:text-xl font-semibold leading-tight">
            Invoices
          </h2>
          <p className="text-sm text-gray-400">3,251 invoices</p>
        </div>

        <div className="flex gap-3 items-center text-gray-400">
          <SlidersHorizontal
            size={18}
            className="cursor-pointer hover:text-gray-200 transition"
          />
          <Download
            size={18}
            className="cursor-pointer hover:text-gray-200 transition"
          />
          <p className="text-white text-sm font-medium">Report</p>
        </div>
      </div>

      {/* Table — Scroll only on small screens */}
      <div className="overflow-x-auto md:overflow-x-visible">
        <table className="w-full min-w-[650px] lg:min-w-full text-sm text-gray-300 border-collapse">
          <thead>
            <tr className="text-gray-400 border-b border-gray-700">
              <th className="py-3 px-3 text-left">Customer name</th>
              <th className="py-3 px-3 text-left">Date</th>
              <th className="py-3 px-3 text-left">Amount</th>
              <th className="py-3 px-3 text-left">Product ID</th>
              <th className="py-3 px-3 text-left">Status</th>
              <th className="py-3 px-3 text-right">Option</th>
            </tr>
          </thead>

          <tbody>
            {invoices.map((invoice, index) => (
              <tr
                key={index}
                className="border-b border-gray-800 hover:bg-[#2a2a31] transition-colors"
              >
                <td className="py-3 px-3 flex items-center gap-3">
                  {invoice.avatar ? (
                    <img
                      src={invoice.avatar}
                      alt={invoice.name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center text-xs font-bold">
                      {invoice.name.charAt(0)}
                    </div>
                  )}
                  <span className="font-medium text-white text-sm sm:text-base">
                    {invoice.name}
                  </span>
                </td>

                <td className="py-3 px-3 whitespace-nowrap">{invoice.date}</td>
                <td className="py-3 px-3 whitespace-nowrap">{invoice.amount}</td>
                <td className="py-3 px-3 whitespace-nowrap">
                  {invoice.productId}
                </td>
                <td className="py-3 px-3 whitespace-nowrap">
                  <span
                    className={`px-3 py-[2px] rounded-full text-xs font-medium ${
                      invoice.status === "Paid"
                        ? "bg-green-500/10 text-green-400"
                        : "bg-orange-500/10 text-orange-400"
                    }`}
                  >
                    {invoice.status}
                  </span>
                </td>

                <td className="py-3 px-3 text-right text-indigo-400 hover:text-indigo-300 cursor-pointer whitespace-nowrap">
                  More
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      {/* <div className="md:hidden flex flex-col gap-3 mt-2">
        {invoices.map((invoice, index) => (
          <div
            key={index}
            className="bg-[#2a2a31] rounded-xl p-4 flex flex-col gap-3 shadow-md"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {invoice.avatar ? (
                  <img
                    src={invoice.avatar}
                    alt={invoice.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center text-sm font-bold">
                    {invoice.name.charAt(0)}
                  </div>
                )}
                <div>
                  <p className="font-medium text-white text-base">
                    {invoice.name}
                  </p>
                  <p className="text-gray-400 text-xs">{invoice.date}</p>
                </div>
              </div>
              <span
                className={`px-3 py-[2px] rounded-full text-xs font-medium ${
                  invoice.status === "Paid"
                    ? "bg-green-500/10 text-green-400"
                    : "bg-orange-500/10 text-orange-400"
                }`}
              >
                {invoice.status}
              </span>
            </div>

            <div className="flex justify-between text-sm text-gray-300">
              <p>
                Amount: <span className="text-white">{invoice.amount}</span>
              </p>
              <p>
                ID: <span className="text-white">{invoice.productId}</span>
              </p>
            </div>

            <div className="text-right text-indigo-400 hover:text-indigo-300 cursor-pointer text-sm font-medium">
              More
            </div>
          </div>
        ))}
      </div> */}
    </div>
  );
}

export default InvoiceTable;
