import React from "react";
import ProfitImg from "../assets/profit.svg"; // or your uploaded image path

function ProfitCard() {
  return (
<>

    <div className="bg-[#a7abff] rounded-3xl p-6 shadow-md w-full sm:w-72 md:w-80 font-sans">
      

      <div className="flex justify-between items-center mb-4">
        
        <div className="flex items-center gap-2">
          
          <div className="bg-white p-2 rounded-lg">
          
             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-receipt-icon lucide-receipt"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/></svg>
            
          </div>
          <h3 className="text-lg font-semibold text-black">Profit</h3>
        </div>
        <button className="text-black"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-ellipsis-vertical-icon lucide-ellipsis-vertical"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg></button>
      </div>

      <div className="flex justify-center items-center mb-4">
        <img
          src={ProfitImg}
          alt="Profit Illustration"
          className="w-40 h-28 object-contain"
        />
      </div>

      <p className="text-sm text-gray-700 font-medium mb-1">
        <span className="text-black font-bold">+14%</span> Since last week
      </p>
      <h2 className="text-3xl font-bold text-black">$12,895.50</h2>
    </div>

    </>
  );
}

export default ProfitCard;
