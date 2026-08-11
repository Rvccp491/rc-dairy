import React from "react";

function RecentOrders() {
  const orders = [
    {
      id: "#1001",
      customer: "Ravi Kumar",
      amount: "₹1,250",
      status: "Completed",
    },
    {
      id: "#1002",
      customer: "Suresh",
      amount: "₹850",
      status: "Pending",
    },
    {
      id: "#1003",
      customer: "Priya",
      amount: "₹1,500",
      status: "Processing",
    },
    {
      id: "#1004",
      customer: "Anil",
      amount: "₹950",
      status: "Completed",
    },
  ];

  return (
    <div className="recent-orders">
      <h3>Recent Orders</h3>

      <table>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.customer}</td>
              <td>{order.amount}</td>
              <td>{order.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecentOrders;