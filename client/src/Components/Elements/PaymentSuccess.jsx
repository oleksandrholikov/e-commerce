import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "@hooks/useContext";
import { useStripe } from "@stripe/react-stripe-js";

export default function PaymentSuccess({ paymentMethodId }) {
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const stripe = useStripe();

    const saveCard = async () => {
        try {
            // 1️⃣ Crée un SetupIntent côté backend
            const res = await fetch("http://localhost:8000/save-card", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ userId: user.id }),
            });

            const { setupIntentClientSecret } = await res.json();

            // 2️⃣ Confirme le SetupIntent avec le paymentMethod du paiement
            const { setupIntent, error } = await stripe.confirmCardSetup(
                setupIntentClientSecret,
                {
                    payment_method: paymentMethodId,
                }
            );

            if (error) {
                console.error("Erreur setupIntent:", error);
            } else {
                console.log("Carte sauvegardée:", setupIntent);
                alert("Carte sauvegardée avec succès !");
            }
        } catch (err) {
            console.error("Erreur sauvegarde:", err);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-10 flex items-center justify-center">
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl overflow-hidden w-full max-w-2xl mx-6">
                <div className="px-8 p-6">
                    <h2 className="text-2xl text-center text-green-500 mb-2">
                        Paiement réussi !
                    </h2>
                    <button
                        className="p-[10px] rounded-lg text-white font-medium bg-[#646ad8] hover:bg-[#ff8614]"
                        type="button"
                        onClick={() => navigate("/")}
                    >
                        Retour au site
                    </button>
                </div>
            </div>
        </div>
    );
}
