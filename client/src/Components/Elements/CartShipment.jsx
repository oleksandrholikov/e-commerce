import React, {useCallback, useContext, useEffect, useState} from "react"
import InputField from "@elements/InputField";
import { AuthContext } from "@hooks/useContext";


export default function ShippingAddress({parcel, destination, carriers, totalPrice, fPrice}) {
    const [deliveryAddress, setDeliveryAddress] = destination;
    const [shipRates, setShipRates] = carriers;
    const [finalPrice, setFinalPrice] = fPrice;
    const { user, loading , userLogOut} = useContext(AuthContext);

    useEffect(() => {
        if (Object.entries(user).length) {
            setDeliveryAddress({
                ...deliveryAddress,
                name: `${user?.firstname} ${user?.lastname?.toUpperCase()}`,
                street1: user?.userAddress?.address,
                zip: user?.userAddress?.zipcode,
                city: user?.userAddress?.city,
                email: user?.email,
                phone: user?.phone
            })
        }

    }, [loading, userLogOut])
    // console.log(delivery)
    

    function invalidObj(object) {
        return Object.values(object).some(
            (value) => value?.toString().trim() === ""
        );
    }
    
    const handleShipment = (e) => {

        e.preventDefault();

        if (!deliveryAddress || invalidObj(deliveryAddress) 
            || !parcel || parcel["height"] == "0") {
            console.log(deliveryAddress)
            console.log("Champs requis incomplets");
            return;
        }

        fetch("http://localhost:8000/shipment/estimate_rates", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                deliveryAddress,
                parcel,
            }),
        })
        .then((res) => res.json())
        .then((result) => {
            console.log(result);
            setShipRates(result.response.rates);
        })
        .catch((error) => console.error(error));

        setFinalPrice(totalPrice);
    };

    return (
        <form>
            <InputField label='Nom' name='name' 
            form={[deliveryAddress, setDeliveryAddress]}/>
            <InputField label='Voie' name='street1' 
            form={[deliveryAddress, setDeliveryAddress]}/>
            <InputField label='Code postal' name='zip' 
            form={[deliveryAddress, setDeliveryAddress]}/>
            <InputField label='Ville' name='city' 
            form={[deliveryAddress, setDeliveryAddress]}/>
            <InputField type="email" label='Email' name='email' 
            form={[deliveryAddress, setDeliveryAddress]}/>
            <InputField type="tel" label='Téléphone' name='phone' 
            form={[deliveryAddress, setDeliveryAddress]}/>

            <button
                type="submit" onClick={handleShipment}
                // disabled={invalidObj(deliveryAddress)}
                className="mx-auto flex items-center mt-3 px-6 py-3 
                bg-[#646ad8] hover:bg-[#ff8614] text-white font-medium 
                rounded-lg transition-colors duration-300
                disabled:cursor-not-allowed disabled:bg-[#d6d8ff]"

            >
                <i className="fa-solid fa-truck-fast"></i>
                <span className="pl-1">&nbsp;Choisir mon livreur&nbsp;</span>
            </button>
        </form>
    );
}