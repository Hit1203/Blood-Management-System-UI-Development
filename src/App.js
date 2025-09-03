import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import BloodStock from './BloodStock';
import DonationRequest from './DonationRequest';
import PatientRequest from './PatientRequest';
import DonorSchedule from './DonorSchedule';

const App = () => {
  return (
    <Router>
      <div>
        <nav style={navStyle}>
          <Link to="/">Blood Stock</Link>
          <Link to="/donation-request">Donation Request</Link>
          <Link to="/patient-request">Patient Request</Link>
          <Link to="/donor-schedule">Donor Schedule</Link>
        </nav>

        <Routes>
          <Route path="/" element={<BloodStock />} />
          <Route path="/donation-request" element={<DonationRequest />} />
          <Route path="/patient-request" element={<PatientRequest />} />
          <Route path="/donor-schedule" element={<DonorSchedule />} />
        </Routes>
      </div>
    </Router>
  );
};

const navStyle = {
  display: 'flex',
  gap: '20px',
  height: '5rem',
  padding: '10px',
  backgroundColor: '#2196f3',
  color: 'white',
  justifyContent: 'center',
};

export default App;
