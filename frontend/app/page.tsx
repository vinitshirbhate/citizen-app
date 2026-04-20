"use client";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background font-sans relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-main/20 to-transparent pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-main/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-48 -left-24 w-72 h-72 bg-chart-1/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Section */}
      <main className="flex-grow flex flex-col items-center justify-center px-6 py-20 z-10">
        <div className="text-center max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 border-border shadow-shadow bg-main text-main-foreground font-bold text-sm mb-6 uppercase tracking-wider transform -rotate-2 hover:rotate-0 transition-transform">
            <span>🚀</span> <span>New</span> Platform Launched
          </div>
          <h1 className="text-5xl md:text-7xl font-heading font-black tracking-tight mb-6 text-foreground">
            Citizen Grievance <br />
            <span className="text-main drop-shadow-md">Reporting</span> Platform
          </h1>
          <p className="text-lg md:text-xl text-foreground font-medium max-w-2xl mx-auto leading-relaxed">
            Report local issues instantly, track resolution progress, and engage with your community leaders to build a better neighborhood. Your voice directly drives change.
          </p>
        </div>

        {/* Login Cards */}
        <div className="flex flex-col md:flex-row gap-8 w-full max-w-4xl justify-center">
          {/* User Card */}
          <div className="flex-1 group flex flex-col bg-secondary-background border-4 border-border rounded-base p-8 shadow-shadow hover:translate-x-boxShadowX hover:translate-y-boxShadowY hover:shadow-none transition-all duration-300">
            <div className="bg-chart-4 w-16 h-16 rounded-full border-4 border-border flex items-center justify-center mb-6 shadow-shadow group-hover:rotate-12 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold font-heading mb-3 text-foreground">Citizen Portal</h2>
            <p className="text-foreground/80 font-medium mb-8 flex-grow">
              Report new grievances, attach images, set location map markers, and view the status of your past reports.
            </p>
            <a
              href="/dashboard/user"
              className="mt-auto block w-full bg-main text-main-foreground text-center font-bold py-4 rounded-base border-2 border-border shadow-shadow hover:translate-x-boxShadowX hover:translate-y-boxShadowY hover:shadow-none transition-all"
            >
              Continue as Citizen
            </a>
          </div>

          {/* Admin Card */}
          <div className="flex-1 group flex flex-col bg-secondary-background border-4 border-border rounded-base p-8 shadow-shadow hover:translate-x-boxShadowX hover:translate-y-boxShadowY hover:shadow-none transition-all duration-300">
            <div className="bg-chart-2 w-16 h-16 rounded-full border-4 border-border flex items-center justify-center mb-6 shadow-shadow group-hover:rotate-12 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold font-heading mb-3 text-foreground">Admin Portal</h2>
            <p className="text-foreground/80 font-medium mb-8 flex-grow">
              Review civilian reports, update issue statuses, interact with reporters, and manage resolutions efficiently.
            </p>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                alert("Admin login disabled for this demo.");
              }}
              className="mt-auto block w-full bg-foreground text-background text-center font-bold py-4 rounded-base border-2 border-border shadow-shadow hover:translate-x-boxShadowX hover:translate-y-boxShadowY hover:shadow-none transition-all"
            >
              Continue as Admin
            </a>
          </div>
        </div>

        {/* Features / Stats row */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl">
          {[
            { label: "Reports Solved", value: "24k+", color: "bg-chart-1" },
            { label: "Active Admins", value: "350+", color: "bg-chart-3" },
            { label: "Avg Resolution", value: "2 Days", color: "bg-chart-4" },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center justify-center p-6 bg-secondary-background border-2 border-border rounded-base shadow-shadow">
              <span className={`px-3 py-1 rounded-full text-sm font-bold border-2 border-border mb-3 ${stat.color}`}>Stat</span>
              <span className="text-4xl font-black font-heading">{stat.value}</span>
              <span className="text-foreground/70 font-bold mt-1 uppercase tracking-wider text-sm">{stat.label}</span>
            </div>
          ))}
        </div>
      </main>

      <footer className="py-8 border-t-2 border-border bg-secondary-background text-center z-10">
        <p className="font-bold text-lg text-foreground">Built with ❤️ for better communities.</p>
      </footer>
    </div>
  );
}
