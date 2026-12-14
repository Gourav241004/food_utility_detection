# Mother's Hut Intelligence Workspace (Full Stack)

Complete full-stack AI computer vision & sentiment verification platform matching the Mother's Hut Intelligence Workspace UI and backed by the Groq + YOLO11/OpenCV dining satisfaction pipeline.

## Project Structure

- `backend/` — FastAPI server + ML pipeline (`full_plate`, `waste_plate`, `empty_plate`, `happy`, `normal`, `angry`)
- `frontend/` — React + Vite + Tailwind CSS application matching the Mother's Hut UI

## 1. Run Backend (`http://localhost:8000`)

```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
```

Add your Groq API key in `backend/.env`:
```env
GROQ_API_KEY=your_actual_groq_api_key_here
```

Start the FastAPI server:
```bash
uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

## 2. Run Frontend (`http://localhost:3000`)

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Deploy to Render

Deploy the backend as a **Web Service**:

- Root Directory: leave blank (repository root)
- Build Command: `pip install -r requirements.txt`
- Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
- Health Check Path: `/api/health`
- Environment variable: `GROQ_API_KEY` (set its value in Render; do not commit it)

The root `main.py` entry point makes that start command import the FastAPI app
from `mothers_hut_intelligence/backend/app.py`.

Deploy the frontend separately as a **Static Site**:

- Root Directory: `mothers_hut_intelligence/frontend`
- Build Command: `npm ci && npm run build`
- Publish Directory: `dist`
- Environment variable: `VITE_API_URL` set to the backend's public Render URL,
  such as `https://your-backend.onrender.com`

The frontend uses `VITE_API_URL` for API calls; local development continues to
use the Vite proxy to `http://localhost:8000`.
