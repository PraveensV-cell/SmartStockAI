import { Search, Bell, UserCircle2, TrendingUp } from "lucide-react";

export default function Navbar() {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <header className="h-16 border-b border-slate-800 bg-[#111827] px-6 flex items-center justify-between">

      {/* Logo */}
      <div className="flex items-center gap-3">
        <TrendingUp className="text-blue-400" size={28} />
        <div>
          <h1 className="text-xl font-bold text-white">
            Stocker AI
          </h1>
          <p className="text-xs text-slate-400">
            AI Powered Trading Platform
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="hidden md:flex items-center bg-[#1E293B] rounded-lg px-4 py-2 w-[380px]">
        <Search size={18} className="text-slate-400" />
        <input
          type="text"
          placeholder="Search Stocks..."
          className="ml-3 bg-transparent outline-none text-white w-full"
        />
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-5">

        <div className="text-right">
          <p className="text-green-400 text-sm font-semibold">
            ● Market Open
          </p>
          <p className="text-xs text-slate-400">
            {today}
          </p>
        </div>

        <Bell className="text-slate-300 cursor-pointer hover:text-white transition" />

        <UserCircle2
          size={34}
          className="text-blue-400 cursor-pointer"
        />

      </div>

    </header>
  );
}