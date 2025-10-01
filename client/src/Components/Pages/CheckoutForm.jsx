import { useState, useContext, useEffect } from "react";
import { useStripe, useElements, CardNumberElement, CardExpiryElement, CardCvcElement } from '@stripe/react-stripe-js';
import { AuthContext } from "@hooks/useContext";
import PaymentSuccess from "../Elements/PaymentSuccess";

export default function CheckoutForm() {
    const stripe = useStripe();
    const elements = useElements();
    const { user } = useContext(AuthContext);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);
    const [cardOwner, setCardOwner] = useState(""); 
    const [saveCard, setSaveCard] = useState(false); // Checkbox
    const [savedCards, setSavedCards] = useState([]);

    const stripeStyle = { style: { base: { "::placeholder": { color: "gray" } } } };

    // Charger les cartes sauvegardées
    useEffect(() => {
        if (!user.id) return;
        fetch("http://localhost:8000/get-saved-cards", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ userId: user.id })
        })
        .then(res => res.json())
        .then(data => setSavedCards(data))
        .catch(console.error);
    }, [user]);

    const handlePayment = async (paymentMethod = null) => {
        console.log("set")
        setLoading(true);
        setError(null);

        if (!stripe || !elements) {
            setError("Stripe n'est pas initialisé.");
            setLoading(false);
            return;
        }

        try {
            // Paiement avec carte sauvegardée
            if (paymentMethod) {
                const res = await fetch("http://localhost:8000/pay-and-save", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        userId: user.id,
                        paymentMethodId: paymentMethod.id,
                        amount: Math.round((JSON.parse(sessionStorage.getItem("cart") || "[]")
                            .reduce((acc, i) => acc + (i.price ?? 0) * (i.quantity ?? 1), 0)) * 100)
                    })
                });
                const data = await res.json();
                if (data.error) throw new Error(data.error);
                setSuccess(true);
            } else {
                // Paiement avec nouvelle carte
                const res = await fetch("http://localhost:8000/create-payment-intent", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ cartProducts: JSON.parse(sessionStorage.getItem("cart") || "[]") }),
                });
                const data = await res.json();
                if (data.error) throw new Error(data.error);

                const card = elements.getElement(CardNumberElement);
                const paymentResult = await stripe.confirmCardPayment(data.clientSecret, {
                    payment_method: { card, billing_details: { name: cardOwner } },
                });

                if (paymentResult.error) throw new Error(paymentResult.error.message);

                if (saveCard && user?.id) {
                    await fetch("http://localhost:8000/save-card", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            paymentMethodId: paymentResult.paymentIntent.payment_method,
                            userId: user.id,
                        }),
                    });
                }

                // Valider la commande
                await fetch("http://localhost:8000/validate-order", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        paymentIntentId: paymentResult.paymentIntent.id,
                        cart: JSON.parse(sessionStorage.getItem("cart") || "[]"),
                        name: cardOwner,
                    }),
                });

                setSuccess(true);
            }
            console.log(sessionStorage.getItem("cart"));
            sessionStorage.removeItem("cart");
            console.log(sessionStorage.getItem("cart"));
        } catch (err) {
            setError(err.message);
        }

        setLoading(false);
    };

    return (
        <div className="pt-8">
            <form className="bg-white p-6 border rounded-lg shadow-md max-w-md mx-auto" onSubmit={e=>e.preventDefault()}>
                <h2 className="text-xl font-bold mb-4">Paiement</h2>

                {/* ================= Saisie automatique cartes ================= */}
                {savedCards.length > 0 && (
                    <div className="mb-6">
                        <h3 className="font-semibold mb-2">Cartes sauvegardées</h3>
                        {savedCards.map(card => (
                            <div key={card.id} className="flex justify-between items-center p-2 border rounded mb-2">
                                <div>
                                    <p className="font-medium">{card.ownerName || cardOwner}</p>
                                    <p>**** **** **** {card.last4} ({card.brand})</p>
                                    <p>Exp: {card.exp_month}/{card.exp_year}</p>
                                </div>
                                <button type="button" className="bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700"
                                    onClick={() => handlePayment(card)}>
                                    Payer avec cette carte
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                {/* ================= Formulaire Stripe Elements ================= */}
                <label className="block mb-2">Nom du titulaire</label>
                <input type="text" value={cardOwner} onChange={e=>setCardOwner(e.target.value)}
                    placeholder="Nom figurant sur la carte" className="p-2 border rounded mb-4 w-full"/>

                <label className="block mb-2">Numéro de carte</label>
                <CardNumberElement options={stripeStyle} className="p-2 border rounded mb-4 w-full"/>
                <label className="block mb-2">Date d’expiration</label>
                <CardExpiryElement options={stripeStyle} className="p-2 border rounded mb-4 w-full"/>
                <label className="block mb-2">CVC</label>
                <CardCvcElement options={stripeStyle} className="p-2 border rounded mb-4 w-full"/>

                {user.id && (
                    <div className="mb-4">
                        <label className="flex items-center gap-2">
                            <input type="checkbox" checked={saveCard} onChange={()=>setSaveCard(!saveCard)}/>
                            Sauvegarder cette carte
                        </label>
                    </div>
                )}

                <button type="button" onClick={() => handlePayment()} disabled={loading||!stripe||!elements||!cardOwner}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50">
                    {loading ? "Paiement..." : "Payer"}
                </button>

                {error && <p className="text-red-500 mt-2">{error}</p>}
                {success && 
                <>
                    <p className="text-green-500 mt-2">Paiement réussi !</p>
                    <PaymentSuccess />
                </>
                }
            </form>
        </div>
    );
}
