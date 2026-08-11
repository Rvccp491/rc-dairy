import React from "react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import StatCard from "../components/StatCard";
import SalesChart from "../components/SalesChart";
import OrderStatus from "../components/OrderStatus";
import RecentOrders from "../components/RecentOrders";
import TopProducts from "../components/TopProducts";

function Dashboard() {
  return (
    <div className="dashboard-container">

      <Sidebar />

      <main className="main-content">

        <Header />

        <div className="stats">

          <StatCard
            title="Total Sales"
            value="₹85,450"
            icon="💰"
          />

          <StatCard
            title="Total Orders"
            value="60"
            icon="🛒"
          />

          <StatCard
            title="Customers"
            value="125"
            icon="👥"
          />

          <StatCard
            title="Products"
            value="35"
            icon="🥛"
          />

        </div>

        <div className="dashboard-grid">

          <SalesChart />

          <OrderStatus />

        </div>

        <div className="dashboard-grid">

          <RecentOrders />

          <TopProducts />

        </div>

      </main>

    </div>
  );
}

export default Dashboard;