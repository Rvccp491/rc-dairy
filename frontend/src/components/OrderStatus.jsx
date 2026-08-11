import React from "react";

function OrderStatus() {
  return (
    <div className="order-status">
      <h3>Order Status</h3>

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
  );
}

export default OrderStatus;