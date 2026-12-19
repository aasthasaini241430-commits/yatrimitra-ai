# 🚆 YatriMitra AI
### Smart Railway Grievance Redressal System

YatriMitra AI is an AI-powered railway grievance redressal system designed to make the process of submitting and managing railway complaints easier, faster, and more efficient.

The system allows passengers to submit complaints and helps classify them based on complaint category, priority, and concerned department.

## 🌟 Features

- **User Complaint Registration:** Passengers can submit railway-related complaints.
- **AI-Based Classification:** Automatically predicts complaint category, priority, and department.
- **Complaint Tracking:** Users can track their submitted complaints using a ticket ID.
- **OCR Integration:** Supports extracting text from uploaded complaint images.
- **Admin Dashboard:** Admin can view and manage submitted complaints.
- **Priority Management:** Complaints are classified as Low, Medium, High, or Critical.
- **Status Management:** Admin can update complaint status.

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- HTML
- CSS
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### AI/ML
- Python
- Machine Learning
- Scikit-learn
- Pandas
- Joblib

### Other Tools
- Git
- GitHub
- VS Code
- Postman

## 📂 Project Structure

```text
YatriMitra-AI/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── ai-model/
│   ├── models/
│   ├── dataset.csv
│   ├── predict.py
│   ├── train_model.py
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/aasthasaini241430-commits/-YatriMitra-AI.git
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Configure your environment variables in a `.env` file according to your backend configuration.

Start the backend using the start script defined in package.json.

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

### 4. AI Model Setup

```bash
cd ai-model
pip install pandas scikit-learn joblib
```

Run the prediction script using Python when required by the backend.

## 🔄 Project Workflow

1. Passenger opens the YatriMitra AI application.
2. Passenger submits a railway complaint.
3. Complaint details are processed by the backend.
4. AI model predicts the complaint category, priority, and department.
5. A unique complaint ticket ID is generated.
6. Admin views the complaint through the dashboard.
7. Admin updates the complaint status.
8. Passenger can track the complaint status.

## 🎯 Project Objective

The main objective of YatriMitra AI is to simplify railway grievance management through automation and machine learning, helping improve complaint classification and management.

## 👩‍💻 Project Information

**Project Name:** YatriMitra AI

**Project Type:** Minor Project

**Domain:** Artificial Intelligence and Web Development

**Developed By:** Aastha Saini

**GitHub Repository:** https://github.com/aasthasaini241430-commits/-YatriMitra-AI

---

⭐ If you find this project interesting, feel free to explore the repository!