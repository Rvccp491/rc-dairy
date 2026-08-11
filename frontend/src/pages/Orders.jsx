import { useEffect, useState } from "react";

function Orders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch("/api/orders")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch orders");
                }

                return response.json();
            })
            .then((data) => {
                setOrders(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error(error);
                setError("Unable to load orders");
                setLoading(false);
            });
    }, []);

    return (
        <div className="orders-page">

            <div className="orders-header">
                <div>
                    <h1>Orders</h1>
                    <p>Manage and view customer orders</p>
                </div>
            </div>

            {loading && (
                <p className="orders-message">
                    Loading orders...
                </p>
            )}

            {error && (
                <p className="orders-error">
                    {error}
                </p>
            )}

            {!loading && !error && (
                <div className="orders-table-container">

                    <table className="orders-table">

                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Customer ID</th>
                                <th>Order Date</th>
                                <th>Total Amount</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>

                            {orders.length === 0 ? (
                                <tr>
                                    <td colSpan="5">
                                        No orders found
                                    </td>
                                </tr>
                            ) : (
                                orders.map((order) => (
                                    <tr key={order.id}>

                                        <td>
                                            #{order.id}
                                        </td>

                                        <td>
                                            {order.customer_id}
                                        </td>

                                        <td>
                                            {new Date(
                                                order.order_date
                                            ).toLocaleDateString()}
                                        </td>

                                        <td>
                                            ₹
                                            {Number(
                                                order.total_amount
                                            ).toLocaleString("en-IN")}
                                        </td>

                                        <td>
                                            <span
                                                className={`order-status ${order.status
                                                    ?.toLowerCase()
                                                    .replace(/\s+/g, "-")}`}
                                            >
                                                {order.status}
                                            </span>
                                        </td>

                                    </tr>
                                ))
                            )}

                        </tbody>

                    </table>

                </div>
            )}

        </div>
    );
}

export default Orders;
