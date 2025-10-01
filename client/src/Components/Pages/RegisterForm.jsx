import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Close from "@assets/Icone/icon-cross.png";

export default function RegisterForm() {
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    username: "",
    email: "",
    password: "",
    roles: "false",
  });
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== confirmPassword) {
      alert("Les mots de passe ne correspondent pas.");
      return;
    }
    const response = await fetch("http://localhost:8000/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (response.ok) {
      const data = await response.json();
      console.log("Inscription réussie :", data);

      alert("Inscription réussie !");
      navigate("/connexion");
    } else {
      const error = await response.json();
      console.error("Erreur :", error);
      alert("Erreur lors de l'inscription.");
    }
  };

  return (
    <div className="fixed inset-0 z-10 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-[url(@assets/Images/bg_mystery.png)] opacity-30"
        style={{
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      ></div>
      <div className="bg-white flex flex-col items-center justify-center gap-3 rounded-xl shadow-lg p-8 w-full max-w-sm relative z-10">
        <div className="flex items-center justify-between w-full">
          <h2 className="text-xl font-bold text-center text-black">
            Création de compte
          </h2>
          <img
            src={Close}
            alt="close this form"
            className="self-end hover:cursor-pointer hover:scale-110 w-7"
            onClick={() => navigate("/")}
          />
        </div>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="firstname"
            placeholder="Prénom"
            value={form.firstname}
            onChange={handleChange}
            className="w-full mb-3 p-2 text-black  border-2 focus:outline-none focus:ring-[#d6d8ff] focus:border-[#d6d8ff] rounded-2xl bg-white"
            required
          />
          <input
            type="text"
            name="lastname"
            placeholder="Nom"
            value={form.lastname}
            onChange={handleChange}
            className="w-full mb-3 p-2 text-black  border-2 focus:outline-none focus:ring-[#d6d8ff] focus:border-[#d6d8ff] rounded-2xl bg-white"
            required
          />
          <input
            type="text"
            name="username"
            placeholder="Nom d'utilisateur"
            value={form.username}
            onChange={handleChange}
            className="w-full mb-3 p-2 text-black  border-2 focus:outline-none focus:ring-[#d6d8ff] focus:border-[#d6d8ff] rounded-2xl bg-white"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full mb-3 p-2 text-black border-2 focus:outline-none focus:ring-[#d6d8ff] focus:border-[#d6d8ff] rounded-2xl bg-white"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Mot de passe"
            value={form.password}
            onChange={handleChange}
            className="w-full mb-4 p-2  text-black border-2 focus:outline-none focus:ring-[#d6d8ff] focus:border-[#d6d8ff] rounded-2xl bg-white"
            required
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirmer le mot de passe"
            onChange={(e) => {
              setConfirmPassword(e.target.value);
            }}
            className="w-full mb-4 p-2  text-black border-2 focus:outline-none focus:ring-[#d6d8ff] focus:border-[#d6d8ff] rounded-2xl bg-white"
            required
          />
          <label>
            Qui êtes-vous ?
            <select
              name="roles"
              className="w-full mb-3 p-2 border border-green-500 rounded-2xl bg-white"
              onChange={(e) =>
                setForm({ ...form, roles: e.target.value === "true" })
              }
            >
              <option value="false" selected>
                Client·e
              </option>
              <option value="true">Vendeur·euse</option>
            </select>
          </label>
          <button
            type="submit"
            className="w-full bg-[#979dd8] focus:outline-none text-white py-2 rounded-2xl hover:bg-[#ff8614]"
          >
            S'inscrire
          </button>
        </form>
        <p className="mt-4 text-sm text-center text-gray-600">
          Vous avez déjà un compte ?
          <a href="/connexion" className="text-[#646ad8] hover:underline pl-2">
            Se connecter →
          </a>
        </p>
      </div>
    </div>
  );
}
