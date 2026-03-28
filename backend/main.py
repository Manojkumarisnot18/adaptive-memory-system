import uvicorn
from mnemonic_api.asgi import application

if __name__ == "__main__":
    print("[\u2705] Adaptive Memory Backend (Django) Live")
    print("[\u26AB] Server running on port 8000")
    print("[\u26AB] Database: SQLite (db.sqlite3)")
    uvicorn.run(application, host="0.0.0.0", port=8000, log_level="info")

