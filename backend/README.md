# MissionBriefing local application

The API integrates the complete `missionbriefing_pipeline.py` from the NXTFRONTIER `backend_v3` folder. It reads Foundry configuration from that folder's `.env`; credentials are never returned by API responses. Each source is processed into isolated graph and visual-asset artifacts. Conversation metadata and messages are stored in the local SQLite database.

The default pipeline location is `C:\Users\Varun Srivastava\Varun\Projects\NXTFRONTIER\backend_v3`. Set `MISSIONBRIEFING_PIPELINE_DIR` if the folder moves.

Install with `python -m pip install -r requirements.txt`, then start from this directory: `python -m uvicorn app:app --host 127.0.0.1 --port 8000`. In `frontend`, run `npm run dev`; Vite forwards `/api` to the API.

The pipeline currently supports PDF, DOCX, PPTX, XLSX, Markdown, TXT, RST, LOG, HTML, HTM, and public web URLs. It extracts source locations and embedded/downloadable visuals, constructs and cleans the graph, and provides the retrieval functions used for grounded chat answers.
