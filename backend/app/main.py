from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Fullstack API - Viole")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # abierto para pruebas locales
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health():
    return {"status": "ok"}  # <--- Esto debe ser un DICCIONARIO, no un string
