import { useState } from "react";

export default function UsersTable({ searchTerm }) {
  const [users, setUsers] = useState([
    { id: "U-1001", village: "Kandy", name: "Kamal Gunaratne", email: "kamal@gmail.com", phone: "0771234567", status: "Active" },
    { id: "U-1002", village: "Galle", name: "Sunil Perera", email: "sunil@gmail.com", phone: "0719876543", status: "Suspended" },
    { id: "U-1003", village: "Matara", name: "Nimal Silva", email: "nimal@gmail.com", phone: "0755554444", status: "Active" },
  ]);

  const toggleStatus = (id) => {
    setUsers(users.map(u => 
      u.id === id ? { ...u, status: u.status === "Active" ? "Suspended" : "Active" } : u
    ));
  };

  const filtered = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.village.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="table-card">
      <table>
        <thead>
          <tr>
            <th>User ID</th>
            <th>Village</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(u => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.village}</td>
              <td><strong>{u.name}</strong></td>
              <td>{u.email}</td>
              <td>{u.phone}</td>
              <td>
                <span className={`badge ${u.status.toLowerCase()}`}>{u.status}</span>
              </td>
              <td>
                <button 
                  className={`action-btn ${u.status === "Active" ? "btn-suspend" : "btn-activate"}`}
                  onClick={() => toggleStatus(u.id)}
                >
                  {u.status === "Active" ? "Suspend" : "Activate"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}