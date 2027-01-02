from fastapi import FastAPI
app = FastAPI(title="Fintech SaaS API", description = "Backend API for Fintech SaaS application", version="0.1.0")

@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "backend"}