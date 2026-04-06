import Sidebar from "../Components/navbar.jsx";

function TimeTracker() {
  const entries = [
    { task: "Dashboard UI polish", project: "Website Redesign", duration: "02:45", date: "Apr 01", billable: true },
    { task: "API integration", project: "CRM Integration", duration: "01:30", date: "Apr 01", billable: true },
    { task: "Client call notes", project: "Blue Orbit", duration: "00:50", date: "Mar 31", billable: false },
    { task: "Sprint planning", project: "Mobile Dashboard", duration: "01:10", date: "Mar 31", billable: true },
  ];

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 bg-silver min-h-screen">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-jet-black">Time Tracker</h1>
            <p className="text-blue-slate">Log hours, monitor billable time, and improve efficiency.</p>
          </div>
          <button className="bg-coral-glow text-white px-5 py-2.5 rounded-lg font-semibold hover:opacity-90 transition w-fit">
            + New Entry
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-5 shadow border-l-4 border-coral-glow">
            <p className="text-blue-slate text-sm mb-2">Today</p>
            <p className="text-3xl font-bold text-jet-black">06:15h</p>
            <p className="text-xs text-blue-slate mt-2">+1:10h vs yesterday</p>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow border-l-4 border-coral-glow">
            <p className="text-blue-slate text-sm mb-2">This Week</p>
            <p className="text-3xl font-bold text-jet-black">31:40h</p>
            <p className="text-xs text-blue-slate mt-2">Target: 40h</p>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow border-l-4 border-coral-glow">
            <p className="text-blue-slate text-sm mb-2">Billable</p>
            <p className="text-3xl font-bold text-jet-black">24:20h</p>
            <p className="text-xs text-blue-slate mt-2">76.9% utilization</p>
          </div>
          <div className="bg-gradient-to-br from-blue-slate to-jet-black rounded-2xl p-5 shadow text-white">
            <p className="text-sm opacity-90 mb-2">Earnings Estimate</p>
            <p className="text-3xl font-bold">$2,188</p>
            <p className="text-xs opacity-80 mt-2">Based on tracked billable hours</p>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
          <div className="xl:col-span-2 bg-white rounded-2xl p-6 shadow">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-jet-black">Weekly Activity</h2>
              <select className="border border-blue-slate/40 rounded-lg px-3 py-2 text-sm text-jet-black">
                <option>Current Week</option>
              </select>
            </div>

            <div className="flex items-end justify-between gap-3 h-48">
              {[5.5, 6.2, 4.8, 7.1, 6.9, 1.4, 0.8].map((hours, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-silver rounded-t-lg overflow-hidden" style={{ height: "170px" }}>
                    <div
                      className="w-full bg-coral-glow rounded-t-lg"
                      style={{ height: `${(hours / 8) * 170}px`, marginTop: `${170 - (hours / 8) * 170}px` }}
                    ></div>
                  </div>
                  <p className="text-xs text-blue-slate">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow">
            <h2 className="text-xl font-bold text-jet-black mb-4">Running Timer</h2>
            <div className="bg-jet-black rounded-xl p-5 text-white mb-4">
              <p className="text-sm text-silver mb-1">Current Task</p>
              <p className="font-semibold">Dashboard QA</p>
              <p className="text-4xl font-bold mt-3">00:42:18</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button className="bg-coral-glow text-white py-2 rounded-lg font-semibold hover:opacity-90 transition">Pause</button>
              <button className="bg-blue-slate text-white py-2 rounded-lg font-semibold hover:opacity-90 transition">Stop</button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-silver/60 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <h2 className="text-xl font-bold text-jet-black">Recent Time Entries</h2>
            <input
              type="text"
              placeholder="Filter by project"
              className="border border-blue-slate/40 rounded-lg px-3 py-2 text-sm w-52 focus:outline-none focus:ring-2 focus:ring-coral-glow"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-jet-black text-white text-sm">
                <tr>
                  <th className="px-6 py-3 font-semibold">Task</th>
                  <th className="px-6 py-3 font-semibold">Project</th>
                  <th className="px-6 py-3 font-semibold">Duration</th>
                  <th className="px-6 py-3 font-semibold">Date</th>
                  <th className="px-6 py-3 font-semibold">Billable</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry, index) => (
                  <tr key={index} className="border-b border-silver/50 hover:bg-silver/30 transition">
                    <td className="px-6 py-4 font-semibold text-jet-black">{entry.task}</td>
                    <td className="px-6 py-4 text-blue-slate">{entry.project}</td>
                    <td className="px-6 py-4 text-jet-black">{entry.duration}</td>
                    <td className="px-6 py-4 text-blue-slate">{entry.date}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          entry.billable
                            ? "bg-coral-glow/15 text-coral-glow"
                            : "bg-blue-slate/15 text-blue-slate"
                        }`}
                      >
                        {entry.billable ? "Yes" : "No"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export default TimeTracker;
