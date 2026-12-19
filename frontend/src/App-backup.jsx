import { useState } from 'react';
import './App.css';

function App() {
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');
const [trackedComplaint, setTrackedComplaint] = useState(null);
const [trackError, setTrackError] = useState('');
const [showTrack, setShowTrack] = useState(false);
const [showAdmin, setShowAdmin] = useState(false);
const [allComplaints, setAllComplaints] = useState([]);
const [adminError, setAdminError] = useState('');

  const [complaint, setComplaint] = useState({
    name: '',
    trainNumber: '',
    coach: '',
    category: '',
    description: ''
  });

  function handleChange(e) {
    setComplaint({
      ...complaint,
      [e.target.name]: e.target.value
    });
  }

   async function handleSubmit(e) {
  e.preventDefault();


  try {
    const response = await fetch(
      'http://localhost:5000/api/complaints/submit',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(complaint)
      }
    );

    

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      console.log('Complaint saved:', data.complaint);
      alert('Complaint submitted successfully!');
      setSubmitted(true);

    } catch (error) {
      console.error(error);
      alert('Backend connection failed. Please check your server.');
    }
  };
  async function handleTrackComplaint(e) {
  e.preventDefault();

  setTrackError('');
  setTrackedComplaint(null);

  try {
    const response = await fetch(
      `http://localhost:5000/api/complaints/${ticketId}`
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message);
    }

    setTrackedComplaint(data.complaint);

  } catch (error) {
    setTrackError(error.message);
  }
}
async function fetchComplaints() {
  try {
    const response = await fetch(
      'http://localhost:5000/api/complaints'
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error('Unable to load complaints');
    }

    setAllComplaints(data);
    setAdminError('');

  } catch (error) {
    setAdminError(error.message);
  }
}
    async function handleUpdateStatus(ticketId, status) {
  try {
    const response = await fetch(
      `http://localhost:5000/api/complaints/${ticketId}/status`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message);
    }

    setAllComplaints((previous) =>
      previous.map((item) =>
        item.ticketId === ticketId ? data.complaint : item
      )
    );

    alert('Complaint status updated successfully!');

  } catch (error) {
    setAdminError(error.message);
  }
}

  return (
    <div className="app">

      <nav className="navbar">
        <h2>🚆 YatriMitra AI</h2>

        <div className="nav-links">
  <a href="#">Home</a>
  <a href="#">About</a>

  <button
    className="login-btn"
    onClick={() => setShowTrack(true)}
  >
    Track Complaint
  </button>

  <button
    className="login-btn"
    onClick={() => {
      setShowAdmin(true);
      fetchComplaints();
    }}
  >
    Admin Dashboard
  </button>
</div>
      </nav>

      <section className="hero">

        <div className="hero-content">
          <p className="tagline">YOUR RAILWAY TRAVEL ASSISTANT</p>

          <h1>Your Journey,<br />Our Responsibility.</h1>

          <p className="description">
            Facing an issue during your train journey?
            Submit your complaint and let our AI-powered
            system help you get it resolved.
          </p>

          <button
            className="primary-btn"
            onClick={() => {
              setShowForm(true);
              setSubmitted(false);
            }}
          >
            Submit a Complaint →
          </button>

          <button
  className="secondary-btn"
  onClick={() => setShowTrack(true)}
>
  Track Complaint
</button>
        </div>

        <div className="hero-image">
          🚆
          <h2>Travel Without Worries</h2>
          <p>We're here to help you.</p>
        </div>

      </section>
{showTrack && (
  <section className="complaint-section">

    <h2>Track Your Complaint</h2>
    <p>Enter your Ticket ID to check complaint status.</p>

    <form onSubmit={handleTrackComplaint} className="complaint-form">

      <label>Enter Ticket ID</label>

      <input
        type="text"
        value={ticketId}
        onChange={(e) => setTicketId(e.target.value)}
        placeholder="Example: YM1794563675617"
        required
      />

      <button type="submit" className="primary-btn">
        Track Complaint
      </button>

    </form>

    {trackError && (
      <p style={{ color: 'red' }}>{trackError}</p>
    )}

    {trackedComplaint && (
      <div className="success-message">

        <h2>Complaint Details</h2>

        <p><strong>Ticket ID:</strong> {trackedComplaint.ticketId}</p>
        <p><strong>Name:</strong> {trackedComplaint.name}</p>
        <p><strong>Train:</strong> {trackedComplaint.trainNumber}</p>
        <p><strong>Coach:</strong> {trackedComplaint.coach}</p>
        <p><strong>Category:</strong> {trackedComplaint.category}</p>
        <p><strong>Description:</strong> {trackedComplaint.description}</p>
        <p><strong>Status:</strong> {trackedComplaint.status}</p>

      </div>
    )}

  </section>
)}
{showAdmin && (
  <section className="complaint-section">

    <h2>Admin Dashboard</h2>
    <p>Manage all passenger complaints here.</p>

    <div className="service-cards">

      <div className="card">
        <h3>Total Complaints</h3>
        <h2>{allComplaints.length}</h2>
      </div>

      <div className="card">
        <h3>Pending</h3>
        <h2>
          {allComplaints.filter(c => c.status === 'Pending').length}
        </h2>
      </div>
      <div className="card">
  <h3>In Progress</h3>
  <h2>
    {allComplaints.filter(c => c.status === 'In Progress').length}
  </h2>
</div>

      <div className="card">
        <h3>Resolved</h3>
        <h2>
          {allComplaints.filter(c => c.status === 'Resolved').length}
        </h2>
      </div>

    </div>

    <h2>All Complaints</h2>

    {adminError && <p>{adminError}</p>}

    {allComplaints.length === 0 ? (
      <p>No complaints available.</p>
    ) : (

      allComplaints.map((item) => (
        <div className="card" key={item.ticketId}>

          <h3>Ticket: {item.ticketId}</h3>

          <p><strong>Name:</strong> {item.name}</p>
          <p><strong>Train:</strong> {item.trainNumber}</p>
          <p><strong>Coach:</strong> {item.coach}</p>
          <p><strong>Category:</strong> {item.category}</p>
          <p><strong>Description:</strong> {item.description}</p>
          <p><strong>Status:</strong> {item.status}</p>
          <label>Update Status:</label>

<select
  value={item.status}
  onChange={(e) =>
    handleUpdateStatus(item.ticketId, e.target.value)
  }
>
  <option value="Pending">Pending</option>
  <option value="In Progress">In Progress</option>
  <option value="Resolved">Resolved</option>
</select>

        </div>
      ))

    )}

    <button
      className="secondary-btn"
      onClick={() => setShowAdmin(false)}
    >
      Close Dashboard
    </button>

  </section>
)}
      {showForm && (
        <section className="complaint-section">

          <h2>Register Your Complaint</h2>
          <p>Tell us about the problem you're facing.</p>

          {submitted ? (

            <div className="success-message">
              <h2>Complaint Submitted Successfully! 🎉</h2>
              <p>Thank you for contacting YatriMitra AI.</p>
              <button
                onClick={() => {
                  setShowForm(false);
                  setComplaint({
                    name: '',
                    trainNumber: '',
                    coach: '',
                    category: '',
                    description: ''
                  });
                }}
              >
                Back to Home
              </button>
            </div>

          ) : (

            <form onSubmit={handleSubmit} className="complaint-form">

              <label>Passenger Name</label>
              <input
                name="name"
                value={complaint.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />

              <label>Train Number</label>
              <input
                name="trainNumber"
                value={complaint.trainNumber}
                onChange={handleChange}
                placeholder="Enter train number"
                required
              />

              <label>Coach Number</label>
              <input
                name="coach"
                value={complaint.coach}
                onChange={handleChange}
                placeholder="Example: B2"
                required
              />

              <label>Complaint Category</label>
              <select
                name="category"
                value={complaint.category}
                onChange={handleChange}
                required
              >
                <option value="">Select category</option>
                <option value="Electrical">Electrical</option>
                <option value="Housekeeping">Housekeeping</option>
                <option value="Security">Security</option>
                <option value="Other">Other</option>
              </select>

              <label>Describe Your Complaint</label>
              <textarea
                name="description"
                value={complaint.description}
                onChange={handleChange}
                placeholder="Explain your problem..."
                required
              />

              <button type="submit" className="primary-btn">
                Submit Complaint
              </button>

            </form>

          )}

        </section>
      )}

      <section className="services">
        <h2>How Can We Help You?</h2>

        <div className="service-cards">

          <div className="card">
            <span>📝</span>
            <h3>Register Complaint</h3>
            <p>Report any problem during your journey.</p>
          </div>

          <div className="card">
            <span>🔍</span>
            <h3>Track Complaint</h3>
            <p>Check the current status of your complaint.</p>
          </div>

          <div className="card">
            <span>🤖</span>
            <h3>AI Assistance</h3>
            <p>Get intelligent complaint categorisation.</p>
          </div>

        </div>
      </section>

    </div>
  );
}

export default App;