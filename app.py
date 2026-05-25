from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from pypdf import PdfReader

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# membaca pdf
pdf_path = Path(__file__).resolve().parent / "data" / "panduan_akademik_dummy.pdf"
pdf_text = ""

if pdf_path.exists():
    reader = PdfReader(pdf_path)
    for page in reader.pages:
        pdf_text += page.extract_text() or ""
else:
    print(f"WARNING: PDF tidak ditemukan: {pdf_path}")

# model request
class Question(BaseModel):
    question: str

# endpoint chatbot
@app.post("/chat")
def chat(data: Question):

    question = data.question.lower()

    # jawaban sederhana
    if "krs" in question:
        answer = "Pengisian KRS dilakukan melalui portal akademik."

    elif "ukt" in question:
        answer = "Pembayaran UKT dilakukan melalui bank mitra kampus."

    elif "jadwal" in question:
        answer = "Jadwal kuliah dapat dilihat pada menu jadwal."

    else:
        answer = "Informasi ditemukan pada dokumen akademik."

    return {
        "question": data.question,
        "answer": answer
    }