import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav>
      <h2>YatriMitra AI</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/register">Register Complaint</Link>
        <Link to="/track">Track Complaint</Link>
        <Link to="/admin-login">Admin Login</Link>
      </div>
    </nav>
  );
}

export default Navbar;