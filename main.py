import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent / "mothers_hut_intelligence" / "backend"
sys.path.insert(0, str(BACKEND_DIR))

from app import app
