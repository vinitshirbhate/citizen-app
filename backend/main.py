from fastapi import FastAPI, Form, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pymongo import MongoClient
import cloudinary
import cloudinary.uploader
import os
from dotenv import load_dotenv
from typing import Optional
from datetime import datetime, timezone
from pydantic import BaseModel
from bson import ObjectId

load_dotenv()

app = FastAPI()

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins, adjust for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB setup
MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
try:
    client = MongoClient(MONGO_URI)
    db = client.get_database("citizen_app")
    grievances_col = db.get_collection("grievances")
except Exception as e:
    print(f"Failed to connect to MongoDB: {e}")

# Cloudinary setup
cloudinary.config(
    cloud_name=os.getenv("CLOUDINARY_CLOUD_NAME"),
    api_key=os.getenv("CLOUDINARY_API_KEY"),
    api_secret=os.getenv("CLOUDINARY_API_SECRET")
)

@app.get("/")
def read_root():
    return {"message": "Welcome to Citizen Grievance API"}

@app.post("/api/grievances")
async def create_grievance(
    description: str = Form(...),
    lat: float = Form(...),
    lng: float = Form(...),
    file: Optional[UploadFile] = File(None)
):
    try:
        image_url = None
        if file:
            # Upload to Cloudinary
            result = cloudinary.uploader.upload(file.file)
            image_url = result.get("secure_url")

        new_grievance = {
            "description": description,
            "location": {
                "lat": lat,
                "lng": lng
            },
            "status": "pending",
            "image_url": image_url,
            "created_at": datetime.now(timezone.utc)
        }

        # Insert into MongoDB
        result = grievances_col.insert_one(new_grievance)
        new_grievance["_id"] = str(result.inserted_id)

        return {"message": "Grievance submitted successfully", "data": new_grievance}
    except Exception as e:
        print(f"Error submitting grievance: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to submit: {e}")

@app.get("/api/grievances")
async def get_grievances():
    try:
        grievances = list(grievances_col.find().sort("created_at", -1))
        for g in grievances:
            g["_id"] = str(g["_id"])
        return {"data": grievances}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

class UpdateStatusRequest(BaseModel):
    status: str

@app.put("/api/grievances/{grievance_id}/status")
async def update_grievance_status(grievance_id: str, request: UpdateStatusRequest):
    try:
        result = grievances_col.update_one(
            {"_id": ObjectId(grievance_id)},
            {"$set": {"status": request.status}}
        )
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Grievance not found")
        return {"message": "Status updated successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
