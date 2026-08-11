import React from "react";
import { useNavigate, useLocation } from "react-router-dom";


function Sidebar() {

    const navigate = useNavigate();
    const location = useLocation();


    const menuItems = [
        {
            name: "Dashboard",
            path: "/dashboard"
        },
        {
            name: "Products",
            path: "/products"
        },
        {
            name: "Customers",
            path: "/customers"
        },
        {
            name: "Orders",
            path: "/orders"
        },
        {
            name: "Reports",
            path: "/reports"
        },
        {
            name: "Settings",
            path: "/settings"
        }
    ];


    return (

        <aside className="sidebar">

            <div className="logo">
                RC Dairy Farm
            </div>


            <nav>

                {menuItems.map((item) => (

                    <button
                        key={item.path}

                        className={
                            location.pathname === item.path
                                ? "menu-item active"
                                : "menu-item"
                        }

                        onClick={() => navigate(item.path)}
                    >
                        {item.name}
                    </button>

                ))}

            </nav>

        </aside>
    );
}


export default Sidebar;
