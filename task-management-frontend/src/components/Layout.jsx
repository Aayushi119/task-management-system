
import React from "react";
import Sidebar from "./Sidebar.jsx";
import Navbar from "./Navbar.jsx";

const Layout = ({ children }) => {
  return (
    <div className="page-shell">
      <Sidebar />

      <main className="main-area">
        <Navbar />
        {children}
      </main>
    </div>
  );
};

export default Layout;
