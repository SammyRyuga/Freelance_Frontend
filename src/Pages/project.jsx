import Sidebar from "../Components/navbar.jsx";

function Project() {
  const projects = [
    { title: "Website Redesign", client: "Nova Studio", progress: 82, due: "Apr 10" },
    { title: "Mobile Dashboard", client: "Blue Orbit", progress: 64, due: "Apr 18" },
    { title: "CRM Integration", client: "Urban Leaf", progress: 47, due: "Apr 26" },
    { title: "Brand System", client: "Pixel Harbor", progress: 23, due: "May 03" },
  ];

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 bg-silver min-h-screen">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-jet-black">Projects</h1>
            <p className="text-blue-slate">Monitor delivery, milestones, and resource load.</p>
          </div>
          <button className="bg-coral-glow text-white px-5 py-2.5 rounded-lg font-semibold hover:opacity-90 transition w-fit">
            Create Project
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-5 shadow border-l-4 border-coral-glow">
            <p className="text-blue-slate text-sm mb-2">Total Projects</p>
            <p className="text-3xl font-bold text-jet-black">26</p>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow border-l-4 border-coral-glow">
            <p className="text-blue-slate text-sm mb-2">On Track</p>
            <p className="text-3xl font-bold text-jet-black">18</p>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow border-l-4 border-coral-glow">
            <p className="text-blue-slate text-sm mb-2">At Risk</p>
            <p className="text-3xl font-bold text-jet-black">5</p>
          </div>
          <div className="bg-gradient-to-br from-blue-slate to-jet-black rounded-2xl p-5 shadow text-white">
            <p className="text-sm opacity-90 mb-2">Team Capacity</p>
            <p className="text-3xl font-bold">74%</p>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 bg-white rounded-2xl p-6 shadow">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-jet-black">Active Projects</h2>
              <select className="border border-blue-slate/40 rounded-lg px-3 py-2 text-sm text-jet-black">
                <option>Sort by Progress</option>
              </select>
            </div>

            <div className="space-y-5">
              {projects.map((project) => (
                <div key={project.title} className="border border-silver rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-semibold text-jet-black">{project.title}</p>
                      <p className="text-sm text-blue-slate">{project.client}</p>
                    </div>
                    <p className="text-sm text-blue-slate">Due {project.due}</p>
                  </div>
                  <div className="w-full h-2 bg-silver rounded-full overflow-hidden">
                    <div
                      className="h-full bg-coral-glow rounded-full"
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-blue-slate mt-2">{project.progress}% complete</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow">
            <h2 className="text-xl font-bold text-jet-black mb-6">Upcoming Milestones</h2>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-silver/40 border border-silver">
                <p className="font-semibold text-jet-black">Client Review</p>
                <p className="text-sm text-blue-slate">Website Redesign</p>
                <p className="text-xs text-coral-glow mt-1">Apr 08</p>
              </div>
              <div className="p-4 rounded-xl bg-silver/40 border border-silver">
                <p className="font-semibold text-jet-black">Sprint Demo</p>
                <p className="text-sm text-blue-slate">Mobile Dashboard</p>
                <p className="text-xs text-coral-glow mt-1">Apr 14</p>
              </div>
              <div className="p-4 rounded-xl bg-silver/40 border border-silver">
                <p className="font-semibold text-jet-black">Data Migration</p>
                <p className="text-sm text-blue-slate">CRM Integration</p>
                <p className="text-xs text-coral-glow mt-1">Apr 19</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Project;
