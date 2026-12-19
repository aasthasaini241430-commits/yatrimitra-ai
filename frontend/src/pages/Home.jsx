import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-page">

      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">SMART RAILWAY GRIEVANCE SYSTEM</span>

          <h1>
            Your Voice,<br />
            <span>Our Priority.</span>
          </h1>

          <p>
            Experience smarter railway grievance management with
            AI-powered complaint registration, tracking and resolution.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="hero-btn primary">
              Register Complaint →
            </Link>

            <Link to="/track" className="hero-btn secondary">
              Track Complaint
            </Link>
          </div>

          <div className="hero-trust">
            <span>✓ Easy Registration</span>
            <span>✓ Smart Tracking</span>
            <span>✓ Faster Resolution</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-circle">
            <div className="train-icon">🚆</div>
            <div className="visual-label">
              <strong>YatriMitra AI</strong>
              <small>Smart Travel. Better Service.</small>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="section-heading">
          <span>WHAT WE OFFER</span>
          <h2>Railway Support, Reimagined.</h2>
          <p>Everything you need for a smooth complaint experience.</p>
        </div>

        <div className="feature-grid">

          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>AI-Powered System</h3>
            <p>Smart complaint categorization and priority identification.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>Easy Registration</h3>
            <p>Submit your railway complaints through a simple process.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📍</div>
            <h3>Live Tracking</h3>
            <p>Track your complaint status using your unique ticket ID.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Faster Resolution</h3>
            <p>Organized complaint management for better response.</p>
          </div>

        </div>
      </section>

      <section className="how-section">
        <div className="section-heading">
          <span>SIMPLE PROCESS</span>
          <h2>How It Works</h2>
          <p>Three simple steps to get your complaint addressed.</p>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <span>01</span>
            <h3>Register</h3>
            <p>Submit your complaint with train and coach details.</p>
          </div>

          <div className="step-card">
            <span>02</span>
            <h3>Get Ticket ID</h3>
            <p>Receive a unique ticket ID for your complaint.</p>
          </div>

          <div className="step-card">
            <span>03</span>
            <h3>Track & Resolve</h3>
            <p>Monitor the status of your complaint easily.</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Your Feedback Matters.</h2>
        <p>Help us make every railway journey better.</p>
        <Link to="/register" className="hero-btn primary">
          Get Started →
        </Link>
      </section>

      <footer className="home-footer">
        <h3>YatriMitra AI</h3>
        <p>Smart Railway Grievance Redressal System</p>
        <small>© 2026 YatriMitra AI. College Project.</small>
      </footer>

    </div>
  );
}

export default Home;