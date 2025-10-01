import React, { useState, useContext, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "@hooks/useContext";
import Alert from "@elements/Alert";
import MoreInfo from "@elements/AddMoreInfoForm";

export default function LoginForm() {
  const { userLogIn } = useContext(AuthContext);
  const [form, setForm] = useState({ email: "", password: "" });  
  const [showAlert, setShowAlert] = useState(false);
  const [showForm, setShowForm] = useState(false);  
  const navigate = useNavigate();
  const location = useLocation();
  const redirection = location.state?.redirection || '/';

 
  const handleChange = (e) => {    setForm({ ...form, [e.target.name]: e.target.value });  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok) {
        console.error("Erreur :", result);
        alert(result.error || "Erreur lors de la connexion.");
        return;
      }

      console.log("Connexion réussie :", result);

     
      // sessionStorage.setItem("user", JSON.stringify(result.user));

      userLogIn(result.user.id);
      // console.log(result.user.lastLog)
      if(result.user.lastLog === null){
        setShowAlert(true)
      }else{
        
        navigate(redirection);
      }          
    } catch (err) {
      console.error("Erreur::", err);
      alert("Une erreur");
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
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-sm  z-10">
        <h2 className="text-xl font-bold text-center text-black mb-6">
          Se connecter
        </h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full mb-3 p-2 text-black border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 border-2 rounded-2xl bg-white"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Mot de passe"
            value={form.password}
            onChange={handleChange}
            className="w-full mb-3 p-2 text-black border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-2xl bg-white"
            required
          />
          <button
            type="submit"
            className="w-full bg-[#979dd8] text-white py-2 rounded-2xl hover:bg-[#ff8614]"
          >
            Se connecter
          </button>
        </form>
        <div className="flex flex-col items-center justify-end">
          <span className="mt-4 text-sm text-center text-gray-600">
            Vous n'avez pas de compte ?
            <a href="/inscription" className="text-[#646ad8] hover:underline pl-2">
              S'inscrire →
            </a>
          </span>
          {/* <span className="mt-4 text-sm text-center text-gray-600">
          Mot de passe oublie? {" "}
          <a href="#" className="text-[#646ad8] hover:underline">
             Click ici →
          </a>          
        </span> */}
        </div>
      </div>
      <Alert
        show={showAlert}
        title="Information"
        message="Voulez-vous ajouter des informations supplémentaires sur vous ?"
        confirmText="Oui, ajoutez"
        cancelText="Non, merci"
        onConfirm={() => {
          setShowForm(true);
          console.log("✅ Item deleted!");
        }}
        onCancel={() => {
          console.log("❌ User cancelled");
          navigate("/");
        }}
        onClose={() => setShowAlert(false)}
      />
      <MoreInfo showForm={showForm} setShowForm={setShowForm} />
    </div>
  );
}
