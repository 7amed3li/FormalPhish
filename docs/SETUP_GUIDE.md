# Setup Guide - FormalPhish

## Prerequisites
- **Python**: 3.10 or higher
- **Node.js**: 18 or higher
- **Git**

## 1. Backend Setup (FastAPI)

The backend powers the detection engine and API.

1.  **Navigate to backend directory**:
    ```bash
    cd backend
    ```

2.  **Create Virtual Environment**:
    ```bash
    python -m venv .venv
    ```

3.  **Activate Virtual Environment**:
    - Windows: `.\.venv\Scripts\activate`
    - Mac/Linux: `source .venv/bin/activate`

4.  **Install Dependencies**:
    ```bash
    pip install -r requirements.txt
    ```

5.  **Run the Server**:
    ```bash
    uvicorn app.main:app --reload
    ```
    - The server will start at `http://localhost:8000`.
    - The database `formalphish.db` will be automatically created.
    - API Documentation: `http://localhost:8000/docs`.

## 2. Frontend Setup (React)

The frontend provides the user interface.

1.  **Navigate to frontend directory**:
    ```bash
    cd frontend
    ```

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Run the Development Server**:
    ```bash
    npm run dev
    ```
    - The app will be available at `http://localhost:5173`.

## 3. Docker Setup (Optional)

You can run the entire stack using Docker Compose.

1.  **Build and Run**:
    ```bash
    docker-compose up --build
    ```
    - Backend: `http://localhost:8000`
    - Frontend: `http://localhost:5173`

## 4. Verification

1.  Open the Frontend URL.
2.  Enter a test message: *"Hesabınız askıya alınmıştır. Hemen http://fake-bank.com giriş yapın."*
3.  Click **Analyze**.
4.  Verify that you see a **High Risk** result with detailed scores.
