import React from 'react';
import { navItems } from '../Data/NavLinks';
import Sidebar from './Sidebar';
import Header from './Header';
import ProfitCard from './ProfitCard';
import ActivityChart from './ActivityChart';
import SalesReport from './SalesReport';
import AnalyticalAICard from './Analytics';
import InvoiceTable from './InvoiceTable';

const Dashboard = () => {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#0d0d0f] text-white font-sans">
      
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-[#111113] border-r border-gray-800">
        <Sidebar navItems={navItems} />
      </aside>
      <div className="flex-1 overflow-y-auto max-h-screen">
        <Header />

        <main className="p-4 sm:p-6 lg:p-8 space-y-6 bg-black">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            <ProfitCard />
            <SalesReport />
            <AnalyticalAICard />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 md:gap-52 gap-4">
            <InvoiceTable />
            <ActivityChart />
          </div>

        </main>
      </div>
    </div>
  );
};

export default Dashboard;
