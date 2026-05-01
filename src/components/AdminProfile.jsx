// src/components/AdminProfile.jsx
import React from "react";

export default function AdminProfile() {
  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="header-info">
          <h2>My Profile</h2>
          <p>Manage your account settings.</p>
        </div>
        <button className="logout-btn">
          {/* Replace with actual logout icon */}
          <span>[⍈] Logout</span> 
        </button>
      </div>

      <div className="profile-content">
        <div className="avatar-section">
          <div className="avatar-wrapper">
            <div className="avatar">A</div>
            <div className="camera-icon">
              {/* Replace with camera icon */}
              <span>[📷]</span> 
            </div>
          </div>
          <h3>Admin</h3>
          <span className="badge">ADMINISTRATOR</span>
        </div>

        <div className="form-section">
          <div className="card">
            <div className="card-header">
              {/* Replace with user icon */}
              <span>[👤] Personal Information</span> 
            </div>
            <div className="card-body personal-info-row">
              <div className="input-group">
                <label>Username</label>
                <div className="input-with-icon">
                  {/* Replace with person icon */}
                  <span>[👤]</span> 
                  <input type="text" placeholder="Username" />
                </div>
              </div>
              <div className="input-group">
                <label>Email Address</label>
                <div className="input-with-icon">
                  {/* Replace with envelope icon */}
                  <span>[✉]</span> 
                  <input type="email" placeholder="Email Address" />
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              {/* Replace with verification icon */}
              <span>[#] Identity Verification</span> 
            </div>
            <div className="card-body verification-form">
              <div className="input-group full-width">
                <label>Sri Lankan NIC Number</label>
                <input type="text" placeholder="Enter NIC" />
              </div>
              
              <div className="full-width-fields">
                <div className="input-group birthday">
                  <label>
                    {/* Replace with calendar icon */}
                    <span>[📅] BIRTHDAY</span>
                  </label>
                  <input type="date" placeholder="mm/dd/yyyy" />
                </div>
                
                <div className="input-group small-field age">
                  <label>AGE</label>
                  <input type="text" placeholder="Age" />
                </div>
                
                <div className="input-group small-field gender">
                  <label>GENDER</label>
                  <input type="text" placeholder="Gender" />
                </div>
              </div>
            </div>
          </div>

          <div className="form-footer">
            <button className="save-changes-btn">
              {/* Replace with save icon */}
              <span>[💾] Save Changes</span> 
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}