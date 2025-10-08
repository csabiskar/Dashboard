import React from 'react';
const Sidebar = ({ navItems }) => {
  
  return (
    <>
      {/* Full Sidebar - visible on large screens */}
      <aside className="fixed top-0 left-0 z-50 h-screen w-64 bg-Sidebar-bg border-r border-gray-700 shadow-sm rounded-tl-3xl rounded-bl-3xl hidden lg:block overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300">
        <div className="flex flex-col h-full p-6">
          {/* Logo */}
          <div className="mb-6">
            <h3 className="text-2xl font-bold mt-12 p-2">
              <span className="text-white">Spectra</span>
            </h3>
          </div>

          {/* Navigation - moved just below title */}
          <nav>
            <ul className="space-y-3 mt-1">
              {navItems.map((item, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className={`flex items-center px-2 py-2 text-sm rounded-lg transition-colors duration-150 ${
                      index === 0
                        ? 'text-white font-medium bg-gray-700'
                        : 'text-white hover:bg-gray-700'
                    }`}
                  >
                    <item.icon className="w-5 h-5 mr-4" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          
        </div>
      </aside>

      {/* medium screens */}
      <aside className="fixed top-0 left-0 z-50 h-screen w-16 bg-Sidebar-bg border-r border-gray-100 shadow-sm rounded-tl-3xl rounded-bl-3xl hidden md:flex lg:hidden flex-col items-center py-6 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300">
        <div className="space-y-6">
          {/* Nav Icons */}
          {navItems.map((item, index) => (
            <a
              key={index}
              href="#"
              title={item.label}
              className={`p-2 rounded-lg ${
                index === 0 ? 'text-logo font-medium' : 'text-gray-500 hover:bg-gray-100'
              }`}
            >
              <item.icon className="w-5 h-5" />
            </a>
          ))}

          
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
