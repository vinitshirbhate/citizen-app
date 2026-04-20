"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, MapPin, CheckCircle2, Clock, Check, X, ShieldAlert, Image as ImageIcon, Map as MapIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import dynamic from "next/dynamic";

interface Grievance {
  _id: string;
  description: string;
  location: { lat: number; lng: number };
  status: string;
  image_url: string | null;
  created_at: string;
}

export default function AdminDashboard() {
  const [grievances, setGrievances] = useState<Grievance[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const fetchGrievances = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/grievances");
      const data = await res.json();
      setGrievances(data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGrievances();
    // Setting up polling for real-time vibe
    const interval = setInterval(fetchGrievances, 10000);
    return () => clearInterval(interval);
  }, []);

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      const previous = [...grievances];
      setGrievances(grievances.map(g => g._id === id ? { ...g, status: newStatus } : g));
      
      const res = await fetch(`http://localhost:8000/api/grievances/${id}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      
      if (!res.ok) {
        setGrievances(previous);
        alert("Failed to update status");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-chart-3 text-foreground";
      case "resolved": return "bg-chart-4 text-foreground";
      case "rejected": return "bg-chart-1 text-foreground";
      default: return "bg-secondary-background";
    }
  };

  const filteredGrievances = filter === "all" ? grievances : grievances.filter(g => g.status === filter);

  const pendingCount = grievances.filter(g => g.status === "pending").length;
  const resolvedCount = grievances.filter(g => g.status === "resolved").length;

  return (
    <div className="min-h-screen bg-background font-sans pb-20">
      {/* Navbar */}
      <header className="sticky top-0 z-50 w-full border-b-4 border-border bg-chart-1 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-background w-10 h-10 rounded-full border-2 border-border shadow-shadow flex items-center justify-center">
            <ShieldAlert className="h-5 w-5 text-foreground" />
          </div>
          <h1 className="text-xl font-bold font-heading text-foreground">Admin Authority Dashboard</h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-bold text-foreground hidden sm:inline-block">Admin Portal</span>
          <a href="/" className="bg-background text-foreground px-4 py-2 rounded-base font-bold text-sm border-2 border-border shadow-shadow hover:translate-y-1 hover:shadow-none transition-all">
            Logout
          </a>
        </div>
      </header>

      <main className="max-w-7xl mx-auto mt-10 px-6 space-y-8">
        
        {/* Top Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-chart-3 border-4 border-border rounded-base p-6 shadow-shadow flex items-center justify-between">
            <div>
              <p className="font-black text-xl mb-1">Pending Issues</p>
              <p className="text-4xl font-heading font-black">{pendingCount}</p>
            </div>
            <Clock className="h-12 w-12 opacity-50" />
          </div>
          <div className="bg-chart-4 border-4 border-border rounded-base p-6 shadow-shadow flex items-center justify-between">
            <div>
              <p className="font-black text-xl mb-1">Resolved</p>
              <p className="text-4xl font-heading font-black">{resolvedCount}</p>
            </div>
            <CheckCircle2 className="h-12 w-12 opacity-50" />
          </div>
          <div className="bg-main border-4 border-border rounded-base p-6 shadow-shadow flex items-center justify-between text-main-foreground">
            <div>
              <p className="font-black text-xl mb-1">Total Reported</p>
              <p className="text-4xl font-heading font-black">{grievances.length}</p>
            </div>
            <AlertTriangle className="h-12 w-12 opacity-50" />
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-center bg-secondary-background border-4 border-border p-4 rounded-base shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]">
          <h2 className="text-2xl font-black font-heading">Reported Grievances</h2>
          <div className="flex gap-2 mt-4 sm:mt-0">
            <Button 
              variant={filter === "all" ? "default" : "outline"}
              onClick={() => setFilter("all")}
              className={`font-bold border-2 border-border transition-all ${filter === "all" ? "bg-foreground text-background shadow-shadow" : "bg-background hover:bg-secondary-background"}`}
            >
              All
            </Button>
            <Button 
              variant={filter === "pending" ? "default" : "outline"}
              onClick={() => setFilter("pending")}
              className={`font-bold border-2 border-border transition-all ${filter === "pending" ? "bg-chart-3 text-foreground shadow-shadow" : "bg-background hover:bg-secondary-background"}`}
            >
              Pending
            </Button>
            <Button 
              variant={filter === "resolved" ? "default" : "outline"}
              onClick={() => setFilter("resolved")}
              className={`font-bold border-2 border-border transition-all ${filter === "resolved" ? "bg-chart-4 text-foreground shadow-shadow" : "bg-background hover:bg-secondary-background"}`}
            >
              Resolved
            </Button>
          </div>
        </div>

        {/* Grievances List */}
        {loading ? (
          <div className="text-center py-20 font-black text-2xl animate-pulse">Loading grievances...</div>
        ) : filteredGrievances.length === 0 ? (
          <div className="text-center py-20 bg-secondary-background border-4 border-border rounded-base border-dashed">
            <h3 className="text-2xl font-black font-heading mb-2">No grievances found</h3>
            <p className="font-medium text-foreground/70">Everything looks good!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredGrievances.map((g) => (
              <div key={g._id} className="bg-background border-4 border-border rounded-base overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] flex flex-col transition-all hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
                
                {/* Image Section */}
                <div className="w-full h-48 bg-secondary-background border-b-4 border-border relative">
                  {g.image_url ? (
                    <img src={g.image_url} alt="Grievance evidence" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-foreground/50">
                      <ImageIcon className="h-10 w-10 mb-2" />
                      <span className="font-bold font-heading">No Image Provided</span>
                    </div>
                  )}
                  {/* Status Badge */}
                  <div className={`absolute top-4 right-4 px-3 py-1 font-black text-sm border-2 border-border rounded-full shadow-shadow uppercase tracking-wider ${getStatusColor(g.status)}`}>
                    {g.status}
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 flex-grow flex flex-col">
                  <div className="flex items-center gap-2 mb-3 text-sm font-bold text-foreground/60 border-b-2 border-border/20 pb-2">
                    <Clock className="h-4 w-4" /> 
                    {new Date(g.created_at).toLocaleString()}
                  </div>
                  
                  <p className="text-lg font-medium mb-6 flex-grow whitespace-pre-wrap">{g.description}</p>
                  
                  <div className="flex items-center gap-2 bg-secondary-background p-3 rounded-base border-2 border-border mb-6">
                    <MapIcon className="h-5 w-5 text-chart-2 shrink-0" />
                    <span className="font-bold font-mono text-sm">
                      Lat: {g.location.lat.toFixed(4)}, Lng: {g.location.lng.toFixed(4)}
                    </span>
                    <a 
                      href={`https://www.openstreetmap.org/?mlat=${g.location.lat}&mlon=${g.location.lng}#map=18/${g.location.lat}/${g.location.lng}`}
                      target="_blank"
                      className="ml-auto bg-chart-2 px-2 py-1 text-xs font-black rounded-base border-2 border-border shadow-shadow hover:translate-y-1 hover:shadow-none transition-all"
                    >
                      View Map
                    </a>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-end gap-3 pt-4 border-t-4 border-border">
                    {g.status !== "rejected" && g.status !== "resolved" && (
                      <Button 
                        onClick={() => updateStatus(g._id, "rejected")}
                        className="bg-chart-1 hover:bg-chart-1/80 text-foreground font-black border-2 border-border shadow-shadow hover:translate-y-1 hover:shadow-none transition-all flex items-center gap-2"
                      >
                        <X className="h-4 w-4" /> Reject
                      </Button>
                    )}
                    {g.status !== "resolved" && (
                      <Button 
                        onClick={() => updateStatus(g._id, "resolved")}
                        className="bg-chart-4 hover:bg-chart-4/80 text-foreground font-black border-2 border-border shadow-shadow hover:translate-y-1 hover:shadow-none transition-all flex items-center gap-2"
                      >
                        <Check className="h-4 w-4" /> Mark Resolved
                      </Button>
                    )}
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

      </main>
    </div>
  );
}
