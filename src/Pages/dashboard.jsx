import Sidebar from "../Components/navbar.jsx";

function Dashboard() {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 bg-silver min-h-screen">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-4xl font-bold text-jet-black mb-2">Dashboard</h1>
            <p className="text-blue-slate">Here is a complete overview of all your projects</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border-2 border-jet-black text-jet-black rounded-lg hover:bg-jet-black hover:text-white transition">
              🔍 Filters
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-coral-glow text-white rounded-lg hover:opacity-90 transition font-semibold">
              ➕ Create Project
            </button>
          </div>
        </div>

        {/* Top Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {/* Overall Revenue */}
          <div className="bg-gradient-to-br from-blue-slate to-jet-black rounded-2xl p-6 text-white shadow-lg">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-sm opacity-90 mb-2">Overall Revenue</p>
                <h2 className="text-3xl font-bold">$25,912</h2>
              </div>
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                📊
              </div>
            </div>
            <p className="text-xs opacity-75">↓ 1.8% Than last month</p>
          </div>

          {/* Total Projects */}
          <div className="bg-white rounded-2xl p-6 shadow border-l-4 border-coral-glow">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-blue-slate text-sm mb-2">Total Projects</p>
                <h3 className="text-3xl font-bold text-jet-black">216</h3>
              </div>
              <div className="w-10 h-10 bg-coral-glow/10 rounded-full flex items-center justify-center text-coral-glow font-bold">3</div>
            </div>
            <p className="text-xs text-blue-slate mt-2">↑1.8% Than last month</p>
          </div>

          {/* Completed */}
          <div className="bg-white rounded-2xl p-6 shadow border-l-4 border-coral-glow">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-blue-slate text-sm mb-2">Completed</p>
                <h3 className="text-3xl font-bold text-jet-black">216</h3>
              </div>
              <div className="w-10 h-10 bg-coral-glow/10 rounded-full flex items-center justify-center text-coral-glow font-bold">✓</div>
            </div>
            <p className="text-xs text-blue-slate mt-2">↑1.8% Than last month</p>
          </div>

          {/* In Progress */}
          <div className="bg-white rounded-2xl p-6 shadow border-l-4 border-coral-glow">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-blue-slate text-sm mb-2">In Progress</p>
                <h3 className="text-3xl font-bold text-jet-black">216</h3>
              </div>
              <div className="w-10 h-10 bg-coral-glow/10 rounded-full flex items-center justify-center text-coral-glow font-bold">→</div>
            </div>
            <p className="text-xs text-blue-slate mt-2">↑1.8% Than last month</p>
          </div>
        </div>

        {/* Middle Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Projects Chart */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold text-jet-black">Projects</h3>
                <p className="text-xs text-blue-slate">Updated 1 minute ago</p>
              </div>
              <select className="text-sm border border-blue-slate rounded px-3 py-1 text-jet-black">
                <option>Monthly</option>
              </select>
            </div>
            <div className="flex items-end justify-around h-40 gap-2 mb-4">
              {[45, 60, 35, 70, 50, 65, 40].map((height, i) => (
                <div key={i} className="flex-1 bg-gradient-to-t from-coral-glow to-coral-glow/70 rounded-t-lg" style={{ height: `${height * 1.5}px` }}></div>
              ))}
            </div>
            <div className="flex justify-around text-xs text-blue-slate">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>

          {/* Time Efficiency */}
          <div className="bg-gradient-to-br from-blue-slate to-jet-black rounded-2xl p-6 text-white shadow-lg">
            <h3 className="text-lg font-bold mb-4">Time Efficiency</h3>
            <div className="mb-6">
              <p className="text-xs opacity-90 mb-2">January</p>
              <div className="relative w-20 h-20 mx-auto">
                <svg className="transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="8"/>
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#ef8354" strokeWidth="8" strokeDasharray="141" strokeDashoffset="47"/>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-sm font-bold">75%</div>
              </div>
            </div>
            <p className="text-xs opacity-75 text-center">Focus on growth</p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Projects Stats */}
          <div className="bg-white rounded-2xl p-6 shadow">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold text-jet-black">Projects</h3>
                <p className="text-xs text-blue-slate">Updated 1 minute ago</p>
              </div>
              <select className="text-sm border border-blue-slate rounded px-3 py-1 text-jet-black">
                <option>Monthly</option>
              </select>
            </div>
            <div className="flex items-end justify-around h-32 gap-1">
              <div className="flex-1 bg-coral-glow rounded-t-lg" style={{ height: "60%" }}></div>
              <div className="flex-1 bg-coral-glow/70 rounded-t-lg" style={{ height: "75%" }}></div>
              <div className="flex-1 bg-blue-slate rounded-t-lg" style={{ height: "45%" }}></div>
            </div>
            <p className="text-center text-2xl font-bold text-jet-black mt-4">2,162</p>
            <p className="text-xs text-blue-slate text-center">↑1.8% Than last month</p>
          </div>

          {/* Total Time Spent */}
          <div className="bg-silver border-2 border-jet-black rounded-2xl p-6">
            <h3 className="text-lg font-bold text-jet-black mb-2">Total Time Spent</h3>
            <div className="flex items-center justify-between">
              <p className="text-4xl font-bold text-jet-black">654</p>
              <div className="text-5xl">⏱️</div>
            </div>
            <p className="text-xs text-blue-slate mt-2">hrs</p>
          </div>

          {/* Employee Activity */}
          <div className="bg-white rounded-2xl p-6 shadow">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-lg font-bold text-jet-black">Employee Activity</h3>
                <p className="text-xs text-blue-slate">Updated 1 minute ago</p>
              </div>
              <select className="text-sm border border-blue-slate rounded px-3 py-1 text-jet-black">
                <option>Monthly</option>
              </select>
            </div>
            <div className="flex gap-2 mb-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-coral-glow to-blue-slate flex items-center justify-center text-white text-xs font-bold">E{i}</div>
              ))}
            </div>
            <p className="text-sm font-semibold text-jet-black">+20%</p>
            <p className="text-xs text-blue-slate">This month's employee activity is higher than last month</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
