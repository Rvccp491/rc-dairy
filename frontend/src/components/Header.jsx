import React from "react";
import { useNavigate } from "react-router-dom";

function Header() {

    const navigate = useNavigate();

    return (
        <div className="header">

            <div>
                <h2>Dashboard</h2>
                <p>Welcome to RC Dairy Farm</p>
            </div>


            <div
                className="user admin-link"
                onClick={() => navigate("/admin-login")}
            >
                <span>Admin</span>
            </div>

        </div>
    );
}

export default Header;
