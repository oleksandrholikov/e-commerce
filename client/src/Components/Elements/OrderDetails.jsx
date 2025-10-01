import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function OrderDetails() {
  const { id } = useParams();//reference
  const [order, setOrder] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8000/api/orders/${id}`, {
      credentials: "include",
    })
      .then(res => res.json())
      .then(data => setOrder(data));
  }, [id]);

  if (!order) return <p>Chargement...</p>;

  if (order.error) return <p>{order.error}</p>;

  return (
    <div className="p-4">
      <Link to="/profile/orders" className="text-blue-600 underline">
        ⬅ Retour à la liste
      </Link>
      <h2 className="text-xl font-bold mt-4 mb-2">
        Commande {order.reference}
      </h2>
      <p><strong>Email:</strong> {order.email}</p>
      <p><strong>Date:</strong> {order.order_date}</p>
      <p><strong>Total:</strong> {order.total_price} €</p>

      <h3 className="mt-4 font-semibold">Produits :</h3>
      <ul className="list-disc ml-6">
        {order.cart.map((item, index) => (
          <li key={index}>
            Produit {item.id} - Quantité: {item.quantity} - Prix: {item.price} €
          </li>
        ))}
      </ul>
    </div>
  );
}