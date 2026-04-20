"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Camera, MapPin, Send, AlertTriangle, FileText, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

// Dynamically import the map as Leaflet strictly requires browser Window
const LocationMap = dynamic(() => import("@/components/map/Map"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[300px] bg-secondary-background border-2 border-border rounded-base flex items-center justify-center">
      <div className="flex flex-col items-center gap-2 animate-pulse">
        <MapPin className="h-8 w-8 text-main" />
        <span className="font-bold">Loading map...</span>
      </div>
    </div>
  ),
});

export default function UserDashboard() {
  const [description, setDescription] = useState("");
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fileInput = document.getElementById("dropzone-file") as HTMLInputElement;
    const file = fileInput?.files?.[0];

    if (!description || !location) {
      alert("Please provide a description and mark the location on the map.");
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const formData = new FormData();
      formData.append("description", description);
      formData.append("lat", location.lat.toString());
      formData.append("lng", location.lng.toString());
      if (file) {
        formData.append("file", file);
      }

      const response = await fetch("http://localhost:8000/api/grievances", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to submit grievance");
      }
      
      setSubmitted(true);
      // Reset after 3 seconds
      setTimeout(() => {
        setSubmitted(false);
        setDescription("");
        setPhotoPreview(null);
        setLocation(null);
        if (fileInput) fileInput.value = "";
      }, 3000);
    } catch (error) {
      console.error(error);
      alert("An error occurred while submitting.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans pb-20">
      {/* Navbar */}
      <header className="sticky top-0 z-50 w-full border-b-4 border-border bg-main px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-background w-10 h-10 rounded-full border-2 border-border shadow-shadow flex items-center justify-center">
            <AlertTriangle className="h-5 w-5 text-foreground" />
          </div>
          <h1 className="text-xl font-bold font-heading text-main-foreground">Citizen Dashboard</h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-bold text-main-foreground hidden sm:inline-block">Welcome, John Doe</span>
          <a href="/" className="bg-foreground text-background px-4 py-2 rounded-base font-bold text-sm border-2 border-transparent hover:bg-background hover:text-foreground hover:border-border transition-all">
            Sign Out
          </a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto mt-10 px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left column: Sidebar / Stats */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-secondary-background border-4 border-border rounded-base p-6 shadow-shadow">
            <h2 className="text-xl font-heading font-black border-b-2 border-border pb-3 mb-4">Your Summary</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center group cursor-pointer">
                <span className="font-bold flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-chart-4" /> Resolved</span>
                <span className="bg-chart-4 px-2 py-1 rounded-base border-2 border-border font-black group-hover:translate-x-1 transition-transform">12</span>
              </div>
              <div className="flex justify-between items-center group cursor-pointer">
                <span className="font-bold flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-chart-3" /> Pending</span>
                <span className="bg-chart-3 px-2 py-1 rounded-base border-2 border-border font-black group-hover:translate-x-1 transition-transform">3</span>
              </div>
            </div>
            
            <div className="mt-8">
              <Button className="w-full bg-chart-1 hover:bg-chart-1/80 text-foreground font-black border-2 border-border shadow-shadow hover:translate-y-1 hover:shadow-none transition-all">
                View Past Reports
              </Button>
            </div>
          </div>
        </div>

        {/* Right column: Report Form */}
        <div className="lg:col-span-9 bg-secondary-background border-4 border-border rounded-base shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] p-8">
          <div className="mb-8 border-b-4 border-border pb-6 flex items-start justify-between">
            <div>
              <h2 className="text-4xl font-heading font-black mb-2 flex items-center gap-3">
                Report Issue
                <span className="bg-main text-main-foreground text-sm px-3 py-1 rounded-full border-2 border-border shadow-shadow">New</span>
              </h2>
              <p className="text-lg font-medium text-foreground/80">Help us identify problems in your area to assign the right authorities.</p>
            </div>
          </div>

          {submitted ? (
            <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in zoom-in duration-300">
              <div className="w-24 h-24 bg-chart-4 rounded-full border-4 border-border flex items-center justify-center mb-6 shadow-shadow">
                <CheckCircle2 className="h-12 w-12 text-foreground" />
              </div>
              <h3 className="text-3xl font-black font-heading mb-4">Report Submitted!</h3>
              <p className="text-xl font-medium max-w-md">Thank you for reporting. Your issue has been logged and sent to the local authorities.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8 relative">
              
              {/* Photo Upload */}
              <div className="space-y-3 relative z-10 bg-background p-6 rounded-base border-2 border-border shadow-shadow group focus-within:-translate-y-1 focus-within:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all">
                <Label className="text-xl font-bold flex items-center gap-2">
                  <Camera className="h-5 w-5 text-chart-2" /> 1. Upload Evidence Phase
                </Label>
                <div className="mt-2">
                  {photoPreview ? (
                    <div className="relative inline-block border-4 border-border rounded-base overflow-hidden shadow-shadow">
                      <img src={photoPreview} alt="Preview" className="max-h-64 object-cover" />
                      <button 
                        type="button" 
                        onClick={() => setPhotoPreview(null)}
                        className="absolute top-2 right-2 bg-chart-2 text-foreground font-black px-3 py-1 border-2 border-border shadow-shadow hover:translate-y-1 hover:shadow-none transition-all rounded-base"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center w-full">
                      <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-44 border-4 border-dashed border-border rounded-base cursor-pointer bg-secondary-background hover:bg-main/5 transition-colors group-hover:border-main">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <Camera className="w-12 h-12 mb-4 text-foreground/50 group-hover:text-main transition-colors" />
                          <p className="mb-2 text-lg font-bold"><span className="underline decoration-main decoration-4">Click to upload</span> or drag and drop</p>
                          <p className="text-sm font-medium text-foreground/70">PNG, JPG or GIF (MAX. 5MB)</p>
                        </div>
                        <Input id="dropzone-file" type="file" className="hidden" accept="image/*" onChange={handlePhotoUpload} />
                      </label>
                    </div>
                  )}
                </div>
              </div>

              {/* Location Marker */}
              <div className="space-y-3 bg-background p-6 rounded-base border-2 border-border shadow-shadow group focus-within:-translate-y-1 focus-within:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all">
                <div className="flex justify-between items-center">
                  <Label className="text-xl font-bold flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-chart-1" /> 2. Mark Location
                  </Label>
                  {location && (
                    <span className="font-bold bg-chart-4 px-3 py-1 text-sm border-2 border-border shadow-shadow rounded-base text-foreground">
                      Coordinates Selected
                    </span>
                  )}
                </div>
                <p className="text-sm font-medium text-foreground/70 mb-2">Click on the map to pinpoint the exact location of the issue.</p>
                <LocationMap onLocationChange={(lat, lng) => setLocation({ lat, lng })} />
              </div>

              {/* Description */}
              <div className="space-y-3 bg-background p-6 rounded-base border-2 border-border shadow-shadow group focus-within:-translate-y-1 focus-within:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all">
                <Label htmlFor="description" className="text-xl font-bold flex items-center gap-2">
                  <FileText className="h-5 w-5 text-chart-3" /> 3. Describe Issue
                </Label>
                <Textarea 
                  id="description" 
                  placeholder="Provide detailed information about the problem... (e.g., Pothole depth, exact landmark, how long it's been there)"
                  className="min-h-[150px] text-lg font-medium resize-y border-4 focus:ring-0 focus:border-main bg-secondary-background"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-4 pt-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  className="text-lg font-bold h-14 px-8 border-4 border-border bg-background hover:bg-secondary-background shadow-shadow hover:translate-y-1 hover:shadow-none transition-all"
                >
                  Save Draft
                </Button>
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="text-lg font-bold h-14 px-8 border-4 border-border bg-main text-main-foreground hover:bg-main/80 shadow-shadow hover:translate-y-1 hover:shadow-none transition-all flex items-center gap-2"
                >
                  {isSubmitting ? "Submitting..." : (
                    <>
                      Submit Report <Send className="h-5 w-5" />
                    </>
                  )}
                </Button>
              </div>

            </form>
          )}

        </div>
      </main>
    </div>
  );
}
