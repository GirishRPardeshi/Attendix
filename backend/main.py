from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import os
from cleaner_utils import detect_and_clean_memory

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/upload/{report_type}")
async def upload_file(report_type: str, file: UploadFile = File(...)):
    if not file.filename.lower().endswith(('.csv', '.xls', '.xlsx')):
        raise HTTPException(status_code=400, detail="Invalid file type. Please upload Excel or CSV.")
    
    try:
        content = await file.read()
        cleaned_data, detected_type = detect_and_clean_memory(content)
        
        if not cleaned_data:
            raise HTTPException(status_code=400, detail=f"Could not process {file.filename}. {detected_type}")
            
        return {
            "message": f"Successfully processed {detected_type}",
            "data": cleaned_data,
            "type": "typeA" if "Type A" in detected_type else "typeB"
        }
    except Exception as e:
        print(f"Server Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
