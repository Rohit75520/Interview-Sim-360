import os
from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
import pdfplumber
import azure.cognitiveservices.speech as speechsdk
from openai import AzureOpenAI
import base64

app = FastAPI()

# Enable CORS so your React app can talk to this server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- CONFIGURATION (Fill these in) ---
AZURE_OPENAI_ENDPOINT = "https://YOUR_RESOURCE_NAME.openai.azure.com/"
AZURE_OPENAI_KEY = "YOUR_KEY"
AZURE_SPEECH_KEY = "YOUR_KEY"
AZURE_SPEECH_REGION = "eastus" # e.g., eastus, centralindia

client = AzureOpenAI(
    azure_endpoint=AZURE_OPENAI_ENDPOINT,
    api_key=AZURE_OPENAI_KEY,
    api_version="2024-02-15-preview"
)

# --- 1. PDF UPLOAD & QUESTION GENERATION ---
@app.post("/upload_resume")
async def upload_resume(file: UploadFile = File(...)):
    # Extract text from PDF
    text = ""
    with pdfplumber.open(file.file) as pdf:
        for page in pdf.pages:
            text += page.extract_text()
    
    # Send to GPT-4o to generate questions
    response = client.chat.completions.create(
        model="gpt-4o", # Make sure this deployment exists in your Azure Studio
        messages=[
            {"role": "system", "content": "You are a technical interviewer. Generate 1 tough technical question based on this resume text."},
            {"role": "user", "content": text}
        ]
    )
    
    question = response.choices[0].message.content
    return {"question": question, "resume_text_preview": text[:100]}

# --- 2. VISION ANALYSIS (Using GPT-4o Vision) ---
@app.post("/analyze_frame")
async def analyze_frame(image_data: str = Form(...)):
    # image_data comes as base64 string from React
    
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "You are an AI tracking eye contact. Output ONLY JSON: {'looking_at_camera': boolean, 'sentiment': 'neutral'|'nervous'|'confident'}"},
            {"role": "user", "content": [
                {"type": "text", "text": "Analyze this webcam frame."},
                {"type": "image_url", "image_url": {"url": image_data}}
            ]}
        ],
        max_tokens=50
    )
    # Parse the JSON response in real implementation
    return {"analysis": response.choices[0].message.content}

# --- 3. AUDIO ANALYSIS (Azure Speech SDK) ---
@app.post("/analyze_audio")
async def analyze_audio(file: UploadFile = File(...)):
    # Save temp file
    temp_filename = "temp_audio.wav"
    with open(temp_filename, "wb") as buffer:
        buffer.write(await file.read())

    # Configure Azure Speech
    speech_config = speechsdk.SpeechConfig(subscription=AZURE_SPEECH_KEY, region=AZURE_SPEECH_REGION)
    audio_config = speechsdk.audio.AudioConfig(filename=temp_filename)
    
    # Enable Pronunciation Assessment
    pronunciation_config = speechsdk.PronunciationAssessmentConfig(
        reference_text="", # Empty because we don't know what they will say
        grading_system=speechsdk.PronunciationAssessmentGradingSystem.HundredMark,
        granularity=speechsdk.PronunciationAssessmentGranularity.Phoneme,
        enable_miscue=True
    )
    
    speech_recognizer = speechsdk.SpeechRecognizer(speech_config=speech_config, audio_config=audio_config)
    pronunciation_config.apply_to(speech_recognizer)

    # Recognize
    result = speech_recognizer.recognize_once_async().get()
    
    # Extract Scores (simplified)
    # In a real app, you parse the JSON result for fluency/prosody scores
    transcription = result.text
    
    return {"transcription": transcription, "status": "Processed"}

# Run with: uvicorn main:app --reload