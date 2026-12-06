# ✨ Quote Generator with History

A full-stack web application that fetches random inspirational quotes from an external API, displays them to users, and automatically stores every generated quote in an SQLite database for future reference.

## 🚀 Features

- **Random Quote Generation:** Fetch inspirational quotes from an external API.
- **Quote History:** Automatically saves every generated quote.
- **Persistent Storage:** Stores quotes using SQLite database.
- **Copy Quote:** Copy your favorite quotes to the clipboard.
- **History Counter:** Displays the total number of saved quotes.
- **Responsive UI:** Clean and user-friendly interface.
- **Error Handling:** Handles API and backend errors.

## 🛠️ Technologies Used

### Frontend
- React.js
- HTML5
- CSS3
- JavaScript

### Backend
- Python
- Flask
- Flask-CORS
- Requests

### Database
- SQLite

### External API
- [DummyJSON Quotes API](https://dummyjson.com/quotes/random)

## 📂 Project Structure

```text
Quote-Generator/
│
├── backend/
│   ├── app.py
│   ├── database.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Quote-Generator
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment (Windows):

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the Flask server:

```bash
python app.py
```

Backend runs at:

`http://127.0.0.1:5000`

### 3. Frontend Setup

Open a second terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm start
```

Frontend runs at:

`http://localhost:3000`

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check backend status |
| GET | `/api/quote` | Fetch and save a random quote |
| GET | `/api/history` | Retrieve saved quote history |

## 🗄️ Database Structure

**Table: quotes**

| Column | Description |
|---|---|
| id | Unique quote ID |
| quote | Quote content |
| author | Quote author |
| created_at | Date and time saved |


## 🎯 Learning Outcomes

Through this project, I learned:

- Integrating external APIs with Python Flask.
- Handling HTTP GET requests.
- Connecting React frontend with Flask backend.
- Storing and retrieving data using SQLite.
- Implementing database operations.
- Managing frontend state using React Hooks.
- Handling API errors and responses.

## 🔮 Future Enhancements

- Favorite quotes functionality.
- Search quotes by author.
- Share quotes on social media.
- Download quotes as images.
- Filter history by date.

## 👨‍💻 Author

**Asin Dinesh**

GitHub: [@asindinesh](https://github.com/asindinesh)

---

⭐ If you like this project, consider giving it a star!
