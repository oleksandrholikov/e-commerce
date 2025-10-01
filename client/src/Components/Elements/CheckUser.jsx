import { useEffect, useRef, useState, useContext } from "react";
import Close from "@assets/Icone/icon-cross.png";
import { AuthContext } from "@hooks/useContext";
import { useNavigate } from "react-router-dom";

export default CheckUser;

function CheckUser({ setShipmt, popUp, setPopUp, cartProducts }) {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  // console.log(popUp)
  // console.log(user);

  // const Buy = async (cartProducts) => {
  //     const res = await fetch("http://localhost:8000/create-payment-intent", {
  //         method: "POST",
  //         headers: { "Content-Type": "application/json" },
  //         body: JSON.stringify({ cartProducts }) // montant en euros
  //     })

  //     const data = await res.json();
  //     // console.log("Client secret :", data.clientSecret);

  //     navigate('/CheckoutForm', {state : { clientSecret: data.clientSecret }});
  // }

  if (!popUp) return null;
  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 z-10 flex items-center justify-center">
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl overflow-hidden w-full max-w-2xl mx-6">
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl overflow-hidden">
            <div className="flex justify-between px-8 pt-6 ">
              <h2 className="text-2xl text-center text-black mb-2 hammersmith-one">
                Paiement
              </h2>

              <div
                className="flex size-7 hover:cursor-pointer hover:bg-slate-100 hover:rounded-[50%] hover:bg-indigo-100 hover:scale-105"
                onClick={() => setPopUp(false)}
              >
                <img
                  src={Close}
                  alt="close this form"
                  className="p-1 rounded-full hover:bg-[#646ad8]/70 hover:scale-110 transition duration-200"
                />
              </div>
            </div>
            <div className="flex px-8 pb-6 gap-5">
              {!user.username ? (
                <>
                  <div className="w-[50%]">
                    <p className="text-center">Voulez-vous vous connecter ?</p>
                    <button
                      type="button"
                      onClick={() => navigate("/connexion", {state: {redirection: '/panier'}})}
                      className="w-full mt-4 flex justify-center items-center px-6 py-3 bg-[#646ad8] hover:bg-[#ff8614] text-white font-medium rounded-lg transition-colors duration-300"
                    >
                      Je me connecte
                    </button>
                  </div>
                  <div className="w-[50%]">
                    <p className="text-center">Non merci</p>
                    <button
                      type="button"
                      onClick={() => {
                        // Buy(cartProducts)
                        // navigate("/CheckoutForm")
                        setShipmt(true)
                        setPopUp((prev) => !prev)
                        
                      }}
                      className="w-full mt-4 flex justify-center items-center px-6 py-3 bg-[#646ad8] hover:bg-[#ff8614] text-white font-medium rounded-lg transition-colors duration-300"
                    >
                      Je commande
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="w-[50%] text-center mx-auto">
                    <p className="font-bold">Vous êtes connecté</p>
                    <button
                      type="button"
                      onClick={() => {
                        // Buy(cartProducts)
                        // navigate("/CheckoutForm")
                        setShipmt(true)
                        setPopUp((prev) => !prev)
                      }}
                      className="w-full mt-4 flex justify-center items-center px-6 py-3 bg-[#646ad8] hover:bg-[#ff8614] text-white font-medium rounded-lg transition-colors duration-300"
                    >
                      Commander
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
