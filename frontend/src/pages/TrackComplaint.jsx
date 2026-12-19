import { useState } from 'react';

function TrackComplaint() {
  const [ticketId, setTicketId] = useState('');
  const [trackedComplaint, setTrackedComplaint] = useState(null);
  const [trackError, setTrackError] = useState('');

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

  return (
    <section className="complaint-section">

      <h2>Track Your Complaint</h2>
      <p>Enter your ticket ID to check complaint status.</p>

      <form onSubmit={handleTrackComplaint} className="complaint-form">

        <label>Enter Ticket ID</label>

        <input
          type="text"
          value={ticketId}
          onChange={(e) => setTicketId(e.target.value)}
          placeholder="Example: YM1794426574527"
          required
        />

        <button type="submit" className="primary-btn">
          Track Complaint
        </button>

      </form>

      {trackError && (
        <p className="error-message">{trackError}</p>
      )}

      {trackedComplaint && (
        <div className="success-message">
          <h3>Complaint Details</h3>

          <p><strong>Ticket ID:</strong> {trackedComplaint.ticketId}</p>
          <p><strong>Name:</strong> {trackedComplaint.name}</p>
          <p><strong>Train:</strong> {trackedComplaint.trainNumber}</p>
          <p><strong>Coach:</strong> {trackedComplaint.coach}</p>
          <p><strong>Category:</strong> {trackedComplaint.category}</p>

<p><strong>AI Priority:</strong> {trackedComplaint.priority}</p>

<p><strong>Assigned Department:</strong> {trackedComplaint.department}</p>

<p><strong>Description:</strong> {trackedComplaint.description}</p>

<p><strong>Status:</strong> {trackedComplaint.status}</p>
{trackedComplaint.image && (
  <div style={{ marginTop: '20px' }}>
    <h3>Uploaded Complaint Photo 📸</h3>

    <img
      src={`http://localhost:5000${trackedComplaint.image}`}
      alt="Uploaded Complaint"
      style={{
        width: '100%',
        maxWidth: '400px',
        maxHeight: '300px',
        objectFit: 'contain',
        borderRadius: '12px',
        marginTop: '10px'
      }}
    />
  </div>
)}
        </div>
      )}

    </section>
  );
}

export default TrackComplaint;