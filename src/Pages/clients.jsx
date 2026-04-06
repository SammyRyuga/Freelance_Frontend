import Sidebar from "../Components/navbar.jsx";

function Clients() {
  const clients = [
    { name: "Nova Studio", contact: "Ava Carter", projects: 6, status: "Active", total: "$12,400" },
    { name: "Blue Orbit", contact: "Noah Price", projects: 3, status: "Pending", total: "$4,850" },
    { name: "Urban Leaf", contact: "Mia Bennett", projects: 8, status: "Active", total: "$21,300" },
    { name: "Pixel Harbor", contact: "Ethan Long", projects: 2, status: "Inactive", total: "$2,100" },
  ];

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 bg-silver min-h-screen">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-jet-black">Clients</h1>
            <p className="text-blue-slate">Track relationships, engagement, and billing health.</p>
          </div>
          <button className="bg-coral-glow text-white px-5 py-2.5 rounded-lg font-semibold hover:opacity-90 transition w-fit">
            Add Client
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-5 shadow border-l-4 border-coral-glow">
            <p className="text-blue-slate text-sm mb-2">Total Clients</p>
            <p className="text-3xl font-bold text-jet-black">47</p>
            <p className="text-xs text-blue-slate mt-2">+6 this month</p>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow border-l-4 border-coral-glow">
            <p className="text-blue-slate text-sm mb-2">Active Contracts</p>
            <p className="text-3xl font-bold text-jet-black">31</p>
            <p className="text-xs text-blue-slate mt-2">65.9% active rate</p>
          </div>
          <div className="bg-gradient-to-br from-blue-slate to-jet-black rounded-2xl p-5 shadow text-white">
            <p className="text-sm opacity-90 mb-2">Monthly Billings</p>
            <p className="text-3xl font-bold">$38,920</p>
            <p className="text-xs opacity-80 mt-2">+12.4% from last month</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-silver/60 flex items-center justify-between">
            <h2 className="text-xl font-bold text-jet-black">Client Directory</h2>
            <input
              type="text"
              placeholder="Search client"
              className="border border-blue-slate/40 rounded-lg px-3 py-2 text-sm w-48 focus:outline-none focus:ring-2 focus:ring-coral-glow"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-jet-black text-white text-sm">
                <tr>
                  <th className="px-6 py-3 font-semibold">Client</th>
                  <th className="px-6 py-3 font-semibold">Primary Contact</th>
                  <th className="px-6 py-3 font-semibold">Projects</th>
                  <th className="px-6 py-3 font-semibold">Status</th>
                  <th className="px-6 py-3 font-semibold">Total Billed</th>
                </tr>
              </thead>
              <tbody>
                {clients.map((client) => (
                  <tr key={client.name} className="border-b border-silver/50 hover:bg-silver/30 transition">
                    <td className="px-6 py-4 font-semibold text-jet-black">{client.name}</td>
                    <td className="px-6 py-4 text-blue-slate">{client.contact}</td>
                    <td className="px-6 py-4 text-blue-slate">{client.projects}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          client.status === "Active"
                            ? "bg-coral-glow/15 text-coral-glow"
                            : client.status === "Pending"
                            ? "bg-blue-slate/15 text-blue-slate"
                            : "bg-jet-black/10 text-jet-black"
                        }`}
                      >
                        {client.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-semibold text-jet-black">{client.total}</td>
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

export default Clients;
