import { useEffect, useState } from "react";

function OrdersList() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch("/api/orders")
      .then(res => res.json())
      .then(data => setOrders(data));
  }, []);

  return (
    <div>
      <h1>Liste des commandes</h1>
      {orders.map(order => (
        <div key={order.id} style={{border:"1px solid #ccc", margin: "10px", padding: "10px"}}>
          <p><strong>Commande #{order.id}</strong></p>
          <p>Email : {order.email}</p>
          <p>Total : {order.total_price} €</p>
          <p>Date : {order.order_date}</p>

          <h4>Produits :</h4>
          <ul>
            {order.cart.map((item, index) => (
              <li key={index}>
                Produit ID: {item.product_id} | Quantité: {item.quantity} | Prix: {item.price} €
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default OrdersList;