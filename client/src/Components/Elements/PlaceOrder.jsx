import React, {useCallback, useContext, useEffect, useState, useRef} from "react"
import EmballerSelect from "@elements/EmballerSelect";
import Btn from "./Btn";

export default function PlaceOrder({shipmt, setShipmt, 
    whitelist, country,
    deliveryAddress, setDeliveryAddress,
    emballerPrice, setEmballerPrice, 
    totalPrice, setTotalPrice, 
    popUp, setPopUp,
    cartProducts, 
    parcel, setParcel}) {
    // const [totalPrice, setTotalPrice] = useState(50);
    const [sousPr, setSousPr] = useState(totalPrice);
    // const emballerPrice = useRef(0);
    // const [emballerPrice, setEmballerPrice] = useState(0);
    useEffect(()=>{
        setSousPr(totalPrice + emballerPrice);
    }, [totalPrice,emballerPrice])

    const parcelData = (cartProducts) => {

        let width = cartProducts.length ? 21 : 0;
        let length = cartProducts.length ? 30 : 0;
        let height = cartProducts.length ? 1 : 0;
        let weight = 0;

        if (cartProducts.length) {
            cartProducts.map((cartItem) => {
                console.log(cartItem);
                fetch(`http://localhost:8000/products/${cartItem.id}`)
                .then((response) => response.json())
                .then((data) => {
                    const [w, l] = data.productInfo.size.replace("cm", "").split("x");
                    width = Math.max(width, parseFloat(w));
                    length = Math.max(length, parseFloat(l));
                    height += 2 * parseFloat(cartItem.quantity);
                    weight +=
                    parseFloat(data.productInfo.weight) *
                    parseFloat(cartItem.quantity);
                    setParcel((values) => {
                        return {
                            ...values,
                            ["width"]: Math.max(parseFloat(values.width), width).toString(),
                            ["length"]: Math.max(parseFloat(values.length),length).toString(),
                            ["height"]: height.toString(),
                            ["weight"]: weight.toFixed(2).toString(),
                        };
                    });
                })
                .catch((err) => console.error(err));
            });
        } else {
            setParcel((values) => {
                return {
                ...values,
                ["width"]: width.toString(),
                ["length"]: length.toString(),
                ["height"]: height.toString(),
                ["weight"]: weight.toString(),
                };
            });
        }
    };
    
    useEffect(() => {
    parcelData(cartProducts);
    }, [cartProducts]);
      
    
    // const handleEmballerChange = ({ price, id }) => {
    //     setTotalPrice(totalPrice + emballerPrice);
    //     setEmballerId(id);
    // };

    return(
        <div>
            <p className="hammersmith-one text-[1.2em] px-3 pt-5">
                Sous-total :
                <span className="float-right">{sousPr.toFixed(2)}€</span>
            </p>
            <EmballerSelect 
                emballerPrice={emballerPrice} 
                setEmballerPrice={setEmballerPrice}
                // setTotalPrice={setTotalPrice}
                // totalPrice={totalPrice}
                // onPriceChange={handleEmballerChange} 
                />

            <div className="w-full p-3">
                <h3 className="hammersmith-one text-[1.2em] pb-1">
                <i className="fa-solid fa-cart-flatbed">&nbsp;</i>
                <span className="pl-2">Format de colis</span>
                </h3>
                <p>
                Dimensions:&nbsp;
                {parcel["width"]} x {parcel["length"]} x {parcel["height"]} cm
                </p>
                <p>Poids : {parcel["weight"]} kg</p>
            </div>

                {/* <div className="w-full p-3"> */}
                    {/* <h3 className="hammersmith-one text-[1.2em] pb-1">
                    <span className="pl-2">Estimation de livraison </span>
                    </h3> */}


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
            { shipmt == false && <>
                    <Btn title='Commander' handler={() => {
                        setPopUp((prev) => !prev)
                    }}/>
            </>}
            {/* {shipmt == true && 
                <p>{deliveryAddress.country}</p>

            }
     */}
                {/* </div> */}
            
        </div>
    )
}