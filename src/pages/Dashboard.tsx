import dash from './Assets/dashboard.png';
import contact from './Assets/contacts.png';
import campaigns from './Assets/emoji_flags.png';
import incidents from './Assets/nearby_error.png';
import feed from './Assets/library_books.png';
import logo from './Assets/falconfeeds-logo-alt2.png';
import diamond from '../pages/Assets/diamond.png';

const SidebarItem = ({ icon, label, active = false }) => {
  return (
    <div
      className={`flex flex-col items-center justify-center w-20 py-4 mb-4 rounded-xl cursor-pointer transition-colors
        ${active ? "bg-[#1E293B]" : "bg-[#0F0F0F] hover:bg-[#1E1E1E]"}`}
    >
      <img src={icon} alt={label} className="w-7 h-7 mb-1" />
      <span
        className={`text-[10px] md:text-[11px] font-semibold ${
          active ? "text-white" : "text-gray-400"
        }`}
      >
        {label}
      </span>
    </div>
  );
};

const Dashboard = () => {
  return (
    <div className="flex h-screen bg-[#0F0F0F] text-white">
      {/* Sidebar - hidden on mobile */}
      <div className="hidden md:flex flex-col items-center min-h-screen p-4 bg-[#0F0F0F] border-r border-[#1E1E1E] w-20">
        <SidebarItem icon={dash} label="OVERVIEW" active />
        <SidebarItem icon={feed} label="ALL FEED" />
        <SidebarItem icon={contact} label="PROFILES" />
        <SidebarItem icon={incidents} label="INCIDENTS" />
        <SidebarItem icon={campaigns} label="CAMPAIGNS" />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="flex flex-wrap justify-between items-center gap-4 px-4 md:px-8 py-4 bg-[#0F0F0F] border-b border-[#1E1E1E]">
          <div className="flex items-center space-x-2 md:space-x-3 text-sm">
            <img src={logo} alt="Logo" className="w-6 h-6 md:w-7 md:h-7" />
            <span className="text-gray-500">DASHBOARD /</span>
            <span className="text-white font-medium">OVERVIEW</span>
          </div>

          <div className="flex items-center space-x-4 md:space-x-6 text-xs md:text-sm">
            <button className="bg-yellow-600 px-3 md:px-4 py-1.5 text-xs rounded flex items-center font-semibold hover:bg-yellow-500 transition">
              <img src={diamond} alt="" className="w-3 h-3 md:w-4 md:h-4 mr-2" />
              UPGRADE
            </button>
            <span className="text-gray-400 cursor-pointer hover:text-white hidden sm:inline">
              HELP CENTER
            </span>
            <span className="text-gray-400 cursor-pointer hover:text-white hidden sm:inline">
              FEEDBACK
            </span>
            <div className="w-8 h-8 md:w-9 md:h-9 bg-green-600 rounded-full flex items-center justify-center font-bold">
              M
            </div>
          </div>
        </header>

        {/* Welcome Section */}
        <main className="p-4 md:p-10 bg-[#0F0F0F]">
          <h1 className="text-[#171717] text-2xl md:text-3xl font-bold mb-2">
            Hi Murdock,
          </h1>
          <p className="text-gray-400 text-sm md:text-base">
            Here’s your summary for the day
          </p>
        </main>
      </div>
    </div>
  );
};


export default Dashboard;
