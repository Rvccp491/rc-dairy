import React from "react";
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import AdminLogin from "./pages/AdminLogin";

import "./App.css";


// ======================================================
// PROTECTED ROUTE
// ======================================================

function ProtectedRoute({ children }) {

    const token = localStorage.getItem("adminToken");

    if (!token) {
        return <Navigate to="/admin-login" replace />;
    }

    return children;
}


// ======================================================
// MAIN APP
// ======================================================

function App() {

    return (

        <BrowserRouter>

            <Routes>

                {/* ==================================================
                    ADMIN LOGIN
                ================================================== */}

                <Route
                    path="/admin-login"
                    element={<AdminLogin />}
                />


                {/* ==================================================
                    PROTECTED APPLICATION
                ================================================== */}

                <Route
                    path="/*"
                    element={

                        <ProtectedRoute>

                            <div className="app">

                                <Sidebar />

                                <div className="main-content">

                                    <Header />

                                    <main>

                                        <Routes>

                                            {/* ROOT */}

                                            <Route
                                                path="/"
                                                element={
                                                    <Navigate
                                                        to="/dashboard"
                                                        replace
                                                    />
                                                }
                                            />


                                            {/* DASHBOARD */}

                                            <Route
                                                path="/dashboard"
                                                element={<Dashboard />}
                                            />


                                            {/* ORDERS */}

                                            <Route
                                                path="/orders"
                                                element={<Orders />}
                                            />

                                        </Routes>

                                    </main>

                                </div>

                            </div>

                        </ProtectedRoute>

                    }
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;
