# CampusConnect

CampusConnect is a React event discovery experience backed by FastAPI and Supabase.

## Run locally

1. Set `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` in `backend/.env`.
2. Apply `database/schema.sql` to your Supabase project.
3. Install and build the React app:

   ```powershell
   cd frontend
   npm install
   npm run build
   cd ..
   ```

4. Start FastAPI from the project root:

   ```powershell
   .\backend\.venv\Scripts\python.exe -m pip install -r backend\requirements.txt
   .\backend\.venv\Scripts\python.exe -m uvicorn app.main:app --app-dir backend --reload
   ```

5. Open http://127.0.0.1:8000.

For frontend development, start the backend on port 8000 and run `npm run dev` from `frontend`; Vite serves the React app on port 5173 and proxies `/api` requests to FastAPI. The API currently exposes event listing and student registrations. Event descriptions, dates, categories, and artwork are presentation defaults until the database schema includes those fields. If the API is unavailable, the interface shows preview events and stores preview registrations in the browser.
