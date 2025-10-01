import React, {useCallback, useContext, useEffect, useState, useRef} from "react"
import InputField from "@elements/InputField";
import { AuthContext } from "@hooks/useContext";
import Btn from "./Btn";


export default function ShippingAddress({parcel, destination, whitelist,
    carriers, totalPrice, fPrice}) {
    const addressTo = useRef([]);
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

    useEffect(() => {
        whitelist.find((country) => {
            if(country.name == deliveryAddress.country) {
                console.log(country, 'is selected')
            }
        })
    }, [deliveryAddress])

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
            addressTo.current = result.response.address_to;
        })
        .catch((error) => console.error(error));

        setFinalPrice(totalPrice);
    };

    return (
        <div className="py-2">
            <h3 className="hammersmith-one text-[1.2em] pb-1">
                <i className="fa-solid fa-location-dot">&nbsp;</i>
                <span className="pl-2">Adresse de livraison</span>
            </h3>
            {shipRates.length == 0 ? (

                <form>
                    {/* <label htmlFor="whitelist" className=' font-medium inline-block w-fit indent-4'>
                        Pays de destination:
                    </label> <br />
                    <select aria-label="country" id="whitelist" 
                    onChange={(e) => {
                        // console.log(e.target.value)
                        setDeliveryAddress(e.target.value)
                        country.current = e.target.value
                    }} defaultValue={deliveryAddress.country}
                    className='w-full p-2 mt-[2px] bg-[#faf8ff] rounded-xl 
                    focus:outline-none focus:ring-2 focus:ring-[#FF8614]'
                    >
                        {whitelist?.map((w) => (
                            <option key={w.id} value={w.name}>
                            {w.name}
                        </option>
                        ))}
                    </select> */}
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

                    <Btn title="Choisir mon livreur" 
                        handler={handleShipment}
                        icon="fa-solid fa-truck-fast"
                        // disabled={!invalidObj(deliveryAddress)}
                    />
                </form>

            ) : (

                <ul className=" border-left-1 border-black">
                    <li>{addressTo.current.name?.toUpperCase()}</li>
                    <li>{addressTo.current.street1}</li>
                    <li>
                    {addressTo.current.zip} {addressTo.current.city}
                    </li>
                    <li>{deliveryAddress.country}</li>
                    <li>{addressTo.current.email}</li>
                    <li>{addressTo.current.phone}</li>
                </ul>

            )}

        </div>
    );
}