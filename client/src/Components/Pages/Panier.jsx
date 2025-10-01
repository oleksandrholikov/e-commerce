import { useState, useEffect, createElement, useContext, useRef, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "@hooks/useContext";
import EmptyCart from "../Elements/EmptyCart";
import FilledCart from "../Elements/FilledCart";
import SkeletonCart from "../Elements/SkeletonCart";
import ShippingAddress from "../Elements/ShippingAddress";
import CheckUser from "../Elements/CheckUser";
import Btn from "@elements/Btn";
import PlaceOrder from "../Elements/PlaceOrder";
export default Cart;

function Cart() {
  const { emballer } = useContext(AuthContext);
  const { user, loading, userLogOut } = useContext(AuthContext);
  const [newOrder, setNewOrder] = useState({
    user: null,
    orderDate: null,
    totalPrice: null,
    email: '',
    cart: [],
    transactionID: '',
  })
  const country = useRef('');
  const [shipmt,setShipmt] = useState(false)
  const [emballerPrice, setEmballerPrice] = useState(0);
  const [showTab, setShowTab] = useState('Domicile');
  const [products, setProducts] = useState([]);
  const [cartProducts, setCartProducts] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [refresh, setRefresh] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [finalPrice, setFinalPrice] = useState(totalPrice);
  const [shipRates, setShipRates] = useState([]);
  // const [useEmballer, setUseEmballer] = useState(false);
  const [rateID, setRateID] = useState("");
  const [popUp, setPopUp] = useState(false);
  const [checkAccount, setCheckAccount] = useState(false);
  const isLoggedIn = user && Object.keys(user).length > 0;
  const navigate = useNavigate();
  const [guestLimit, setGuestLimit] = useState(null);
  const [whitelist, setWhitelist] = useState([]);

  const [parcel, setParcel] = useState({
    length: 0,
    width: 0,
    height: 0,
    distance_unit: "cm",
    weight: 0,
    mass_unit: "kg",
  });
  const [deliveryAddress, setDeliveryAddress] = useState({
    name: "",
    street1: "",
    city: "",
    zip: "",
    country: "France",
    phone: "",
    email: "",
  });

  useEffect(() => {
    function priceSetter() {
      let shipRate = shipRates?.find((rate) => rate.object_id === rateID);
      shipRate = parseFloat(shipRate?.amount_local) || 0;

      // const emballerPrice = (useEmballer && emballer.available) ? parseFloat(emballer.price) : 0

      setFinalPrice(parseFloat(totalPrice) + parseFloat(shipRate) + parseFloat(emballerPrice));
    }

    priceSetter();
  }, [totalPrice, shipmt, rateID, emballerPrice]);

  // useEffect(()=>{console.log(deliveryAddress)},[deliveryAddress])

  const grpByService = shipRates.reduce((array, rate) => {
    const isPickup = rate.servicelevel.name.toLowerCase().includes('point');
    const index = isPickup ? 'Point Relais' : 'Domicile'

    if (!array[index]) {
      array[index] = [];
    }

    array[index].push(rate);

    return array;
  }, {});

  const handleTransaction = (e) => {
    e.preventDefault();
    fetch("http://localhost:8000/transaction/purchase_label", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        rateID,
      }),
    })
    .then((res) => res.json())
    .then((result) => {
      console.log(result)
       setNewOrder({
        ...newOrder,
        transactionID: result.response.object_id,
      })
    })
    .catch((error) => console.error(error));
  }

  useEffect(() => {
    setIsLoading(true);
    fetch("http://localhost:8000/products")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data.member);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setIsLoading(false);
      });

  }, []);

  useEffect(() => {
    // if (!deliveryAddress.country) return;

    fetch(`http://localhost:8000/whitelist_countries`)
      .then((res) => res.json())
      .then((data) => {
        // find the country object
        setWhitelist(data.member)
        const country = data.member?.find(
          (c) => c.name.toLowerCase() === deliveryAddress.country.toLowerCase()
        );
        const limit = country?.noneUserTotal ?? 100;
        console.log(limit, "limit used");
        setGuestLimit(limit);
      })
      .catch((err) => console.error(err));
  }, [loading]);

 

  useEffect(() => {
    const cartItems = JSON.parse(sessionStorage.getItem("cart")) || [];
    setCartProducts(cartItems);
    if (cartProducts.length === 0) {
      setTotalPrice(0);
    }
    console.log(cartProducts);
  }, [refresh]);

  function invalidObj(object) {
    return Object.entries(object).some(([key, value]) => {
      if (key !== 'user') {
        return (value?.toString() ?? "").trim() === "";
      }
      return false
    });
  }

  const handleOrder = () => {
     if (!isLoggedIn && guestLimit !== null && finalPrice > guestLimit) {
      alert(
        `Vous devez être connecté pour commander au-delà de ${guestLimit} €.`
      );
      return;
    }
    
    console.log(newOrder)
    
    let date = new Date()
    
    setNewOrder(prevOrder => ({
      ...prevOrder,
      user: user?.id ? `users/${user?.id}` : null,
      totalPrice: finalPrice,
      email: deliveryAddress.email,
      cart: cartProducts,
      orderDate: date.toISOString(),
    }));
    
    if (!invalidObj(newOrder)) {
      postOrder()
    } else {
      console.log('order not posted')
    }
  }

  useEffect(() => {
    // console.log(whitelist)
    console.log(deliveryAddress)
  }, [deliveryAddress, whitelist, shipmt])

  useEffect(() => {
    handleOrder();
  }, [userLogOut, cartProducts, deliveryAddress.email, rateID, newOrder.transactionID])

  const postOrder = () => {
      console.log(newOrder)
      fetch('http://localhost:8000/orders', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newOrder),
      })
      .then((res) => {
        res.json()
        if (res.ok) {
          navigate("/CheckoutForm")
          // console.log('navigate to checkout')
        }
      })
      .then((result) => console.log(result))
      .catch((error) => console.error(error))
  }

  

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <div className="text-center text-[35px] p-5 hammersmith-one">
          Votre panier
        </div>
        <SkeletonCart />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="text-center text-[35px] p-5 hammersmith-one">
        Votre panier
      </div>
      <div className="sm:flex mx-auto w-[80%] gap-10">
        <div className="md:w-[60%] sm:max-md:w-[50%] rounded-md shadow-md shadow-black/30">
          {cartProducts.length === 0 ? (
            <EmptyCart />
          ) : (
            <FilledCart
              shipmt={shipmt}
              setShipmt={setShipmt}
              cartProducts={cartProducts}
              setCartProducts={setCartProducts}
              products={products}
              refresh={refresh}
              setRefresh={setRefresh}
              totalPrice={totalPrice}
              setTotalPrice={setTotalPrice}
              shipRates={shipRates}
            />
          )}
        </div>
        <div className="relative rounded-md shadow-md shadow-black/30 bg-[#f1ecff] 
        md:w-[40%] sm:max-md:w-[50%]">
          <PlaceOrder shipmt={shipmt} setShipmt={setShipmt}
          whitelist={whitelist} country={country}
          deliveryAddress={deliveryAddress} setDeliveryAddress={setDeliveryAddress}
          emballerPrice={emballerPrice} setEmballerPrice={setEmballerPrice}
          totalPrice={totalPrice} setTotalPrice={setTotalPrice} 
          popUp={popUp} setPopUp={setPopUp}
          cartProducts={cartProducts} 
          parcel={parcel} setParcel={setParcel}/>

          <div className="w-full p-3">
            
            {shipmt == true  && (
              <>
              <ShippingAddress
                parcel={parcel}
                destination={[deliveryAddress, setDeliveryAddress]}
                whitelist={whitelist}
                carriers={[shipRates, setShipRates]}
                totalPrice={totalPrice}
                fPrice={[finalPrice, setFinalPrice]}
              />
            {shipRates[0] &&
              <div>
                <h3 className="hammersmith-one text-[1.2em] pb-1">
                  <i className="fa-solid fa-location-dot">&nbsp;</i>
                  <span className="pl-2">Mode de livraison</span>
                </h3>
                <div>
                  <div className="mt-2">
                    {Object.entries(grpByService).map(([service, rates]) => (
                      <button
                        key={service}
                        onClick={() => setShowTab(service)}
                        className={`w-1/2 py-2 bg-[#979dd8] rounded-t-xl${
                          showTab == service
                            ? " bg-[#faf8ff] text-bdPurple font-semibold"
                            : "bg-[#979dd8] text-white rounded-t-xl"
                        }`}
                      >
                        {service}
                      </button>
                    ))}
                  </div>
                </div>
                <ul>
                  {Object.entries(grpByService).map(([service, rates]) => (
                    <li key={service}>
                      {/* <span className="pl-5 font-semibold text-[1.1em]">
                        {service}
                      </span> */}
                      <ul
                        className={`${
                          service !== showTab ? "hidden" : ""
                        } bg-[#faf8ff] px-3 rounded-b-3xl`}
                      >
                        {rates.map((rate, index) => (
                          <li
                            key={rate.object_id}
                            className="relative last:pb-3"
                          >
                            {/* <img src={`${rate.service_image_75}`} alt={`logo de ${rate.service}`} /> */}
                            <input
                              id={`${service}0${index}`}
                              type="radio"
                              name="carrier"
                              value={rate.object_id}
                              checked={rateID === rate.object_id}
                              className="peer absolute top-[50%] translate-y-[-50%] left-5 appearance-none 
                              border-2 border-bdPurple checked:bg-[#f1ecff] w-[15px] h-[15px] rounded-full 
                              checked:ring-[#f1ecff] checked:ring-2"
                              onChange={(e) => {
                                console.log(e.target.value);
                                console.log(index);
                                setRateID(e.target.value);
                              }}
                            />
                            <label
                              htmlFor={`${service}0${index}`}
                              className="cursor-pointer inline-block w-full p-5 text-right mt-2 bg-[#faf8ff] rounded-2xl 
                            hover:ring-2 hover:ring-bdPurple peer-checked:hover:ring-0
                            peer-checked:font-semibold peer-checked:bg-bdPurple peer-checked:text-[#faf8ff]"
                            >
                              <span className=" text-[0.8em]">
                                {rate.servicelevel.name}
                              </span>{" "}
                              <br />
                              {rate.provider} <br />
                              <span className="text-[1.2em] font-semibold">
                                {rate.amount_local} {rate.currency_local}
                              </span>
                            </label>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
                <p className="hammersmith-one text-[1.4em] p-3">
                  Total :
                  {rateID ? (
                    <span className="float-right">
                      {finalPrice.toFixed(2)}€
                    </span>
                  ):(
                    <span className="float-right pt-1.5 text-[0.7em] italic opacity-40">
                      {" "}
                      sélectionnez un livreur
                    </span>
                  )}
                </p>
                
                <Btn title={`Payez ${finalPrice.toFixed(2)}€`}
                  handler={(e) => {
                    console.log('paiement clicked')
                    handleTransaction(e)
                    // navigate("/CheckoutForm")
                    // setPopUp((prev) => !prev)
                  }}
                  disabled={
                    !rateID.length ||
                    (!isLoggedIn &&
                      guestLimit !== null &&
                      finalPrice > guestLimit)
                  }
                  icon="fa-solid fa-cart-shopping pt-0.5 pr-2"
                />

                {!isLoggedIn &&
                  guestLimit !== null &&
                  finalPrice > guestLimit && (
                    <>
                      <p className="text-red-500 text-center mt-2">
                        Connectez-vous pour commander au-delà de {guestLimit}.
                      </p>

                      <button
                        type="button"
                        onClick={() => navigate("/connexion")}
                        className="w-full mt-4 flex justify-center items-center px-6 py-3 bg-[#646ad8] hover:bg-[#ff8614] text-white font-medium rounded-lg transition-colors duration-300"
                      >
                        Se connecter
                      </button>
                    </>
                  )}
              </div>
              }
            </>)}
          </div>
        </div>
      </div>
      <CheckUser
        setShipmt={setShipmt}
        popUp={popUp}
        setPopUp={setPopUp}
        cartProducts={cartProducts}
        // rateID={rateID}
      />
    </div>
  );
}
