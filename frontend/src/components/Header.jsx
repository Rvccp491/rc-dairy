import React from "react";

function Header() {
  return (
    <div className="header">
      <div>
        <h2>Dashboard</h2>
        <p>Welcome to RC Dairy Farm</p>
      </div>

      <div className="user">
        <span>Admin</span>
      </div>
    </div>
  );
}

export default Header;