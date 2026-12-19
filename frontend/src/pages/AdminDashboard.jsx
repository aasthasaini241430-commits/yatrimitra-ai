import { useEffect, useState } from 'react';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts';

function AdminDashboard() {
  const [allComplaints, setAllComplaints] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('newest');
  const [adminError, setAdminError] = useState('');
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  // Display AI confidence score
  function confidenceLabel(value) {
    if (value === undefined || value === null) return 'Not available';

    const score = Number(value);

    if (score >= 70) return 'High Confidence';
    if (score >= 40) return 'Medium Confidence';
    return 'Low Confidence';
  }

  function confidenceDisplay(value) {
    if (value === undefined || value === null) return 'Not available';
    return `${Number(value).toFixed(2)}%`;
  }

  // Export complaints to Excel
  function exportComplaints() {
    if (allComplaints.length === 0) {
      alert('No complaints available to export!');
      return;
    }

    const worksheet = XLSX.utils.json_to_sheet(allComplaints);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, 'Complaints');

    const excelBuffer = XLSX.write(workbook, {
      bookType: 'xlsx',
      type: 'array'
    });

    const file = new Blob([excelBuffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });

    saveAs(file, 'YatriMitra_Complaints.xlsx');
  }

  // Search and filter complaints
  const filteredComplaints = allComplaints.filter((complaint) => {
    const matchesSearch = complaint.ticketId
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesPriority =
      priorityFilter === 'All' ||
      complaint.priority === priorityFilter;

    const matchesDepartment =
      departmentFilter === 'All' ||
      complaint.department === departmentFilter;

    const matchesStatus =
      statusFilter === 'All' ||
      complaint.status === statusFilter;

    return matchesSearch && matchesPriority &&
      matchesDepartment && matchesStatus;
  });

  // Sort complaints
  const sortedComplaints = [...filteredComplaints].sort((a, b) => {
    if (sortOrder === 'newest') {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }

    if (sortOrder === 'oldest') {
      return new Date(a.createdAt) - new Date(b.createdAt);
    }

    if (sortOrder === 'priority') {
      const priorityOrder = {
        Critical: 4,
        High: 3,
        Medium: 2,
        Low: 1
      };

      return priorityOrder[b.priority] - priorityOrder[a.priority];
    }

    return 0;
  });

  // Fetch all complaints
  async function fetchComplaints() {
    try {
      const response = await fetch(
        'http://localhost:5000/api/complaints',
        {
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem('adminToken')}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error('Unable to load complaints');
      }

      setAllComplaints(data.complaints || []);
      setAdminError('');

    } catch (error) {
      setAdminError(error.message);
    }
  }

  // Update complaint status
  async function handleUpdateStatus(ticketId, status) {
    try {
      const response = await fetch(
        `http://localhost:5000/api/complaints/${ticketId}/status`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${sessionStorage.getItem('adminToken')}`
          },
          body: JSON.stringify({ status })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Status update failed');
      }

      await fetchComplaints();
      alert('Complaint status updated successfully!');

    } catch (error) {
      alert(error.message);
    }
  }

  useEffect(() => {
    fetchComplaints();
  }, []);

  // Dashboard statistics
  const total = allComplaints.length;
  // AI Analytics Data

const categoryData = [
  {
    name: 'Electrical',
    value: allComplaints.filter(c => c.category === 'Electrical').length
  },
  {
    name: 'Housekeeping',
    value: allComplaints.filter(c => c.category === 'Housekeeping').length
  },
  {
    name: 'Security',
    value: allComplaints.filter(c => c.category === 'Security').length
  },
  {
    name: 'Other',
    value: allComplaints.filter(c => c.category === 'Other').length
  }
];

const priorityData = ['Critical', 'High', 'Medium', 'Low'].map(priority => ({
  name: priority,
  complaints: allComplaints.filter(c => c.priority === priority).length
}));

const departmentData = ['Electrical', 'Housekeeping', 'Security', 'General'].map(department => ({
  name: department,
  complaints: allComplaints.filter(c => c.department === department).length
}));

  const pending = allComplaints.filter(
    item => item.status === 'Pending'
  ).length;

  const inProgress = allComplaints.filter(
    item => item.status === 'In Progress'
  ).length;

  const resolved = allComplaints.filter(
    item => item.status === 'Resolved'
  ).length;

  const critical = allComplaints.filter(
    item => item.priority === 'Critical'
  ).length;

  // Logout
  function handleLogout() {
    sessionStorage.removeItem('adminToken');
    window.location.href = '/admin-login';
  }

  return (
    <section className="complaint-section">

      <h2>Admin Dashboard</h2>
      <p>Manage and monitor all railway complaints.</p>

      {/* Search */}
      <input
        type="text"
        placeholder="Search complaint by Ticket ID..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      {/* Priority Filter */}
      <select
        value={priorityFilter}
        onChange={(e) => setPriorityFilter(e.target.value)}
        className="search-input"
      >
        <option value="All">All Priorities</option>
        <option value="Critical">Critical</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>

      {/* Department Filter */}
      <select
        value={departmentFilter}
        onChange={(e) => setDepartmentFilter(e.target.value)}
        className="search-input"
      >
        <option value="All">All Departments</option>
        <option value="Electrical">Electrical</option>
        <option value="Housekeeping">Housekeeping</option>
        <option value="Security">Security</option>
        <option value="General">General</option>
      </select>

      <br />

      {/* Status Filter */}
      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
        className="search-input"
      >
        <option value="All">All Statuses</option>
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Resolved">Resolved</option>
      </select>

      {/* Sorting */}
      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
        className="search-input"
      >
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
        <option value="priority">Highest Priority First</option>
      </select>

      <button
        className="primary-btn"
        onClick={fetchComplaints}
        style={{ marginRight: '12px' }}
      >
        🔄 Refresh Complaints
      </button>

      {/* Export */}
      <button
        style={{ marginRight: '12px' }}
        className="primary-btn"
        onClick={exportComplaints}
      >
        Export to Excel ↓
      </button>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="primary-btn"
      >
        Logout
      </button>

      {adminError && (
        <p className="error-message">{adminError}</p>
      )}

      {/* Dashboard Statistics */}
      <div className="service-cards">

        <div className="card">
          <h3>Total Complaints</h3>
          <h2>{total}</h2>
        </div>

        <div className="card">
          <h3>Pending</h3>
          <h2>{pending}</h2>
        </div>

        <div className="card">
          <h3>In Progress</h3>
          <h2>{inProgress}</h2>
        </div>

        <div className="card">
          <h3>Resolved</h3>
          <h2>{resolved}</h2>
        </div>

        <div className="card">
          <h3>Critical Complaints</h3>
          <h2>{critical}</h2>
        </div>

      </div>

      <h2 style={{ marginTop: '35px', marginBottom: '25px' }}>
        All Complaints
      </h2>

      {allComplaints.length === 0 ? (
        <p>No complaints available.</p>
      ) : filteredComplaints.length === 0 ? (
        <p>No complaints match your search or filters.</p>
      ) : (

        sortedComplaints.map(item => (

          <div
            className="card complaint-card"
            key={item.ticketId}
          >

            <h3>{item.ticketId}</h3>

            <button
              className="primary-btn"
              onClick={() => setSelectedComplaint(item)}
            >
              View Details
            </button>

            <p>
              <strong>Name:</strong> {item.name}
            </p>

            <p>
              <strong>Train:</strong> {item.trainNumber}
            </p>

            <p>
              <strong>Coach:</strong> {item.coach}
            </p>

            <p>
              <strong>Category:</strong> {item.category}
            </p>

            <p>
              <strong>AI Priority:</strong>{' '}
              <span className={`priority-badge ${item.priority.toLowerCase()}`}>
                {item.priority}
              </span>
            </p>

            <p>
              <strong>Assigned Department:</strong> {item.department}
            </p>

            <p>
              <strong>Description:</strong> {item.description}
            </p>

            <p>
              <strong>Status:</strong>{' '}
              <span className={`status-badge ${item.status.toLowerCase().replace(' ', '-')}`}>
                {item.status}
              </span>
            </p>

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

      {/* View Details Modal */}
      {selectedComplaint && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedComplaint(null)}
        >
          <div
            className="details-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="modal-close"
              onClick={() => setSelectedComplaint(null)}
            >
              ×
            </button>

            <h2>Complaint Details</h2>

            <p>
              <strong>Ticket ID:</strong> {selectedComplaint.ticketId}
            </p>

            <p>
              <strong>Name:</strong> {selectedComplaint.name}
            </p>

            <p>
              <strong>Train:</strong> {selectedComplaint.trainNumber}
            </p>

            <p>
              <strong>Coach:</strong> {selectedComplaint.coach}
            </p>

            <p>
              <strong>Category:</strong> {selectedComplaint.category}
            </p>

            <p>
              <strong>Priority:</strong> {selectedComplaint.priority}
            </p>

            <p>
              <strong>Department:</strong> {selectedComplaint.department}
            </p>

            {/* AI Confidence Scores */}
            <div style={{
              marginTop: '20px',
              padding: '15px',
              borderRadius: '10px',
              background: '#f1f5f9'
            }}>
              <h3>🤖 AI Prediction Confidence</h3>

              <p>
                <strong>Category Confidence:</strong>{' '}
                {confidenceDisplay(selectedComplaint.categoryConfidence)}
                {' — '}
                {confidenceLabel(selectedComplaint.categoryConfidence)}
              </p>

              <p>
                <strong>Priority Confidence:</strong>{' '}
                {confidenceDisplay(selectedComplaint.priorityConfidence)}
                {' — '}
                {confidenceLabel(selectedComplaint.priorityConfidence)}
              </p>

              <p>
                <strong>Department Confidence:</strong>{' '}
                {confidenceDisplay(selectedComplaint.departmentConfidence)}
                {' — '}
                {confidenceLabel(selectedComplaint.departmentConfidence)}
              </p>

              <small>
                Confidence scores represent the model's estimated confidence,
                not guaranteed prediction accuracy.
              </small>
            </div>

            <p>
              <strong>Status:</strong> {selectedComplaint.status}
            </p>

            <p>
              <strong>Description:</strong> {selectedComplaint.description}
            </p>

            {selectedComplaint.image && (
              <div style={{ marginTop: '20px' }}>
                <h3 style={{ marginBottom: '12px' }}>
                  Uploaded Complaint Photo 📸
                </h3>

                <img
                  src={`http://localhost:5000${selectedComplaint.image}`}
                  alt="Complaint"
                  style={{
                    width: '100%',
                    maxHeight: '300px',
                    objectFit: 'contain',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0'
                  }}
                />
              </div>
            )}

          </div>
        </div>
      )}

    </section>
  );
}

export default AdminDashboard;