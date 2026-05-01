import { useState } from "react";

export default function OfficersTable({ searchTerm }) {
  const [officers, setOfficers] = useState([
    { id: "OFF-201", village: "Yala", name: "Officer Bandara", badge: "WP-5022", phone: "0777778888", status: "Active" },
    { id: "OFF-205", village: "Wilpattu", name: "Officer Rathnayake", badge: "WP-8810", phone: "0712223333", status: "Active" },
    { id: "OFF-209", village: "Udawalawe", name: "Officer Jayasuriya", badge: "WP-3341", phone: "0784445555", status: "Suspended" },
  ]);

  const toggleStatus = (id) => {
    setOfficers(officers.map(o => 
      o.id === id ? { ...o, status: o.status === "Active" ? "Suspended" : "Active" } : o
    ));
  };

  const filtered = officers.filter(o => 
    o.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    o.badge.toLowerCase().includes(searchTerm.toLowerCase()) ||
    o.village.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="table-card">
      <table>
        <thead>
          <tr>
            <th>User ID</th>
            <th>Village</th>
            <th>Name</th>
            <th>Badge No</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(o => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.village}</td>
              <td><strong>{o.name}</strong></td>
              <td>{o.badge}</td>
              <td>{o.phone}</td>
              <td>
                <span className={`badge ${o.status.toLowerCase()}`}>{o.status}</span>
              </td>
              <td>
                <button 
                  className={`action-btn ${o.status === "Active" ? "btn-suspend" : "btn-activate"}`}
                  onClick={() => toggleStatus(o.id)}
                >
                  {o.status === "Active" ? "Suspend" : "Activate"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}