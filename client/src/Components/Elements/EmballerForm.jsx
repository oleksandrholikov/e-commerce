import React, { useContext, useState } from "react";
import { AuthContext } from "@hooks/useContext";

export default function EmballerForm({ active, setActive }) {
  const { emballer, setEmballer } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    name: emballer.name,
    price: emballer.price,
    available: emballer.available,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setEmballer(formData);
    alert("Données d'emballage mises à jour ");
    setActive(false); // закриваємо після збереження
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md relative">
        <button
          onClick={() => setActive(false)}
          className="absolute top-2 right-2 text-gray-500 hover:text-black"
        >
          ✕
        </button>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold">Paramètres d’emballage</h2>

          <div className="flex flex-col">
            <label className="font-medium">Nom</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="border rounded p-2"
            />
          </div>

          <div className="flex flex-col">
            <label className="font-medium">Prix (€)</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              className="border rounded p-2"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name="available"
              checked={formData.available}
              onChange={handleChange}
            />
            <label className="font-medium">Disponible</label>
          </div>

          <button
            type="submit"
            className="bg-green-500 text-white rounded-lg px-4 py-2 hover:bg-green-600"
          >
            Sauvegarder
          </button>
        </form>
      </div>
    </div>
  );
}
