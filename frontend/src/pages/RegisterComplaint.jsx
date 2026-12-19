import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function RegisterComplaint() {
  const navigate = useNavigate();
const [imageFile, setImageFile] = useState(null);
const [isListening, setIsListening] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');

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
  function startVoiceInput() {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert('Voice input is not supported. Please use Google Chrome.');
    return;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = 'en-IN';
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onstart = () => {
    setIsListening(true);
  };

  recognition.onresult = (event) => {
  const transcript = Array.from(event.results)
    .slice(event.resultIndex)
    .filter((result) => result.isFinal)
    .map((result) => result[0].transcript)
    .join(' ');

  if (!transcript.trim()) return;

  setComplaint((prev) => ({
    ...prev,
    description: prev.description
      ? prev.description + ' ' + transcript
      : transcript
  }));
};

  recognition.onerror = () => {
    alert('Voice input failed. Please try again.');
    setIsListening(false);
  };

  recognition.onend = () => {
    setIsListening(false);
  };

  recognition.start();
}

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const response = await fetch(
        'http://localhost:5000/api/complaints/submit',
        {
          method: 'POST',
         body: (() => {
  const formData = new FormData();

  Object.entries(complaint).forEach(([key, value]) => {
    formData.append(key, value);
  });

  if (imageFile) {
    formData.append('image', imageFile);
  }

  return formData;
})()
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Submission failed');
      }

      setTicketId(data.complaint.ticketId);
      setSubmitted(true);

    } catch (error) {
      alert('Error submitting complaint: ' + error.message);
    }
  }

  return (
    <section className="complaint-section">

      <h2>Register Your Complaint</h2>
      <p>Tell us about the problem you're facing.</p>

      {submitted ? (

        <div className="success-message">
          <h2>Complaint Submitted Successfully! 🎉</h2>
          <p>Thank you for contacting YatriMitra AI.</p>

          <h3>Your Ticket ID: {ticketId}</h3>

          <button onClick={() => navigate('/')}>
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
          <button
  type="button"
  onClick={startVoiceInput}
  style={{
    marginTop: '10px',
    marginBottom: '15px',
    background: isListening ? '#dc2626' : '#12345a',
    color: 'white',
    padding: '10px 18px',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer'
  }}
>
  {isListening ? '🔴 Listening...' : '🎤 Speak Your Complaint'}
</button>
<label>Upload Complaint Photo (Optional)</label>

<input
  type="file"
  accept="image/*"
  onChange={(e) => setImageFile(e.target.files[0])}
/>
          <button type="submit" className="primary-btn">
            Submit Complaint
          </button>

        </form>

      )}

    </section>
  );
}

export default RegisterComplaint;