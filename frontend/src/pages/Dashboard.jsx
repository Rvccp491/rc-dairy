import React from "react";

function Dashboard() {
    return (
        <div className="dashboard-page">

            {/* ================= STATS ================= */}

            <section className="stats">

                <div className="stat-card">
                    <div className="stat-icon">💰</div>

                    <div>
                        <p>Total Sales</p>
                        <h2>₹85,450</h2>
                    </div>
                </div>


                <div className="stat-card">
                    <div className="stat-icon">🛒</div>

                    <div>
                        <p>Total Orders</p>
                        <h2>60</h2>
                    </div>
                </div>


                <div className="stat-card">
                    <div className="stat-icon">👥</div>

                    <div>
                        <p>Customers</p>
                        <h2>125</h2>
                    </div>
                </div>


                <div className="stat-card">
                    <div className="stat-icon">🥛</div>

                    <div>
                        <p>Products</p>
                        <h2>35</h2>
                    </div>
                </div>

            </section>


            {/* ================= DASHBOARD GRID ================= */}

            <section className="dashboard-grid">

                {/* SALES OVERVIEW */}

                <div className="chart-card">

                    <h2>Sales Overview</h2>

                    <div className="simple-chart">

                        <div className="chart-values">
                            <span>8000</span>
                            <span>6000</span>
                            <span>4000</span>
                            <span>2000</span>
                            <span>0</span>
                        </div>

                        <div className="chart">

                            <div className="chart-line"></div>

                            <div className="chart-months">
                                <span>Jan</span>
                                <span>Feb</span>
                                <span>Mar</span>
                                <span>Apr</span>
                                <span>May</span>
                                <span>Jun</span>
                                <span>Jul</span>
                            </div>

                        </div>

                    </div>

                </div>


                {/* ORDER STATUS */}

                <div className="order-status">

                    <h2>Order Status</h2>

                    <div className="status">
                        <span>Pending</span>
                        <strong>12</strong>
                    </div>

                    <div className="status">
                        <span>Processing</span>
                        <strong>8</strong>
                    </div>

                    <div className="status">
                        <span>Completed</span>
                        <strong>35</strong>
                    </div>

                    <div className="status">
                        <span>Cancelled</span>
                        <strong>5</strong>
                    </div>

                </div>

            </section>


            {/* ================= RECENT ORDERS ================= */}

            <section className="recent-orders">

                <h2>Recent Orders</h2>

                <table>

                    <thead>

                        <tr>
                            <th>Order ID</th>
                            <th>Customer</th>
                            <th>Date</th>
                            <th>Amount</th>
                            <th>Status</th>
                        </tr>

                    </thead>


                    <tbody>

                        <tr>
                            <td>#ORD001</td>
                            <td>Ramesh</td>
                            <td>11-Aug-2026</td>
                            <td>₹2,450</td>
                            <td>
                                <span className="order-status completed">
                                    Completed
                                </span>
                            </td>
                        </tr>


                        <tr>
                            <td>#ORD002</td>
                            <td>Suresh</td>
                            <td>11-Aug-2026</td>
                            <td>₹1,850</td>
                            <td>
                                <span className="order-status processing">
                                    Processing
                                </span>
                            </td>
                        </tr>


                        <tr>
                            <td>#ORD003</td>
                            <td>Mahesh</td>
                            <td>10-Aug-2026</td>
                            <td>₹3,200</td>
                            <td>
                                <span className="order-status pending">
                                    Pending
                                </span>
                            </td>
                        </tr>


                        <tr>
                            <td>#ORD004</td>
                            <td>Rajesh</td>
                            <td>10-Aug-2026</td>
                            <td>₹1,250</td>
                            <td>
                                <span className="order-status completed">
                                    Completed
                                </span>
                            </td>
                        </tr>

                    </tbody>

                </table>

            </section>

        </div>
    );
}

export default Dashboard;
