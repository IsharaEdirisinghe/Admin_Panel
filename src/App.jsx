// src/App.jsx
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import UsersTable from "./components/UsersTable";
import OfficersTable from "./components/OfficersTable";
import AdminProfile from "./components/AdminProfile"; // Import the new profile page
import "./App.css";

export default function App() {
  const [activeTab, setActiveTab] = useState("users");
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="admin-layout">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="main-viewport">
        {/* Only show top bar if profile is NOT active */}
        {activeTab !== "profile" && (
          <TopBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        )}
        <div className="content-container">
          {activeTab === "users" && (
            <UsersTable searchTerm={searchTerm} />
          )}
          {activeTab === "officers" && (
            <OfficersTable searchTerm={searchTerm} />
          )}
          {activeTab === "profile" && (
            <AdminProfile />
          )}
        </div>
      </div>
    </div>
  );
}