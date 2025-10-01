import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function OrdersList() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/api/orders/user", {
      credentials: "include", 
    })
      .then(res => res.json())
      .then(data => setOrders(data));
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Mes commandes</h2>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Référence</th>
            <th className="p-2 border">Date</th>
            <th className="p-2 border">Total</th>
            <th className="p-2 border">Détails</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <tr key={order.id} className="hover:bg-gray-100">
              <td className="p-2 border">{order.reference}</td>
              <td className="p-2 border">{order.order_date}</td>
              <td className="p-2 border">{order.total_price} €</td>
              <td className="p-2 border">
                <Link
                  to={`/order/${order.id}`}
                  className="text-blue-600 underline"
                >
                  Voir détails
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}