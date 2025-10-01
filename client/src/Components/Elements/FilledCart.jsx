import React, { useState, useEffect, createElement } from "react";

import Plus from "@assets/Icone/icon-add.png";
import Moins from "@assets/Icone/icon-less.png";
import Suppr from "@assets/Icone/icon-delete.png";
import defaultImg from "@assets/Images/default.jpg";

export default function FilledCart({
  shipmt,
  setShipmt,
  cartProducts,
  setCartProducts,
  products,
  refresh,
  setRefresh,
  totalPrice,
  setTotalPrice,
  shipRates,
}) {
  const [images, setImages] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:8000/images`)
      .then((res) => res.json())
      .then((data) => {
        setImages(data.member);
        // console.log(data);
      })
      .catch((err) => console.error(err));
  }, []);

  const getImageForProduct = (productId) => {
    const imageObj = images.find(
      (img) => img.product === `/products/${productId}`
    );
    return imageObj ? imageObj.image : defaultImg;
  };

    const More = (id, condition, quantity, stock, name, price) => {
        // console.log("Veut : " + quantity + ", mais reste : " + stock);
        // console.log(name + "et le prix : " + price, "stock", stock);
        let cartItem = JSON.parse(sessionStorage.getItem("cart"));

        let cart = cartItem.map((item) => {
            if (item.id === id && item.condition === condition) {
                if (quantity < stock) {
                    return {...item, quantity: item.quantity + 1};
                }
            }
            return item;
        })
        
        sessionStorage.setItem("cart", JSON.stringify(cart));
        setCartProducts((prev) =>
            prev.map((item) => 
                item.id === id && item.condition === condition ? { ...item, quantity: item.quantity + 1 } : item
            )
        );

        setRefresh((prev) => !prev);
    };

    const Less = (id, condition, quantity) => {
        let cartItem = JSON.parse(sessionStorage.getItem("cart"));

        let cart = cartItem.map((item) => {
            if (item.id === id && item.condition === condition) {
                if (quantity > 1) {
                    return {...item, quantity: item.quantity - 1};
                }
            }
            return item;
        })
        
        sessionStorage.setItem("cart", JSON.stringify(cart));
        setCartProducts((prev) =>
            prev.map((item) => 
                item.id === id && item.condition === condition ? { ...item, quantity: item.quantity - 1 } : item
            )
        );

        setRefresh((prev) => !prev);
    };
    const Remove = (id, condition) => {
        
        setCartProducts((prev) =>
            prev.filter(
                (item) => !(item.id === id && item.condition === condition)
            )
        );
        console.log(cartProducts.length);

        let cart = JSON.parse(sessionStorage.getItem("cart")) || [];
        cart = cart.filter(
            (item) => !(String(item.id) === String(id) && String(item.condition) === String(condition))
        );
        
        sessionStorage.setItem("cart", JSON.stringify(cart));

        setRefresh((prev) => !prev);
    };

    useEffect(() => {
        let tPrice = 0;

        cartProducts.forEach((item) => {
            products.forEach((prod) => {
                if (prod.id == item.id) {
                const itemPrice =
                    item.condition === "neuf" ? item.price : item.price - 2;
                const pPrice = Math.round(itemPrice * item.quantity * 100) / 100;
                tPrice += pPrice;
                }
            });
        });

        if (totalPrice != tPrice) {
            tPrice = Math.round(tPrice * 100) / 100;
            setTotalPrice(tPrice);
        }
    }, [refresh, products, totalPrice]);

    return (
        cartProducts.map((items, index) => {
            var pName = "";
            var unitPrice = 0;
            var pPrice = 0;
            var stock = 0;
            var pages = 0;
            var size = 0;
            var weight = 0;
            let condition = "new";
            let quantity = items.quantity;
            
            products.map((prod) => {
                if (prod.id == items.id) {
                pName = prod.name;
                unitPrice = parseFloat(prod.price).toFixed(2);
                pPrice = Math.round((items.price * items.quantity)* 100) / 100;
                stock = prod.stock;
                pages = prod.productInfo.pages;
                size = prod.productInfo.size;
                weight = prod.productInfo.weight;
                condition = items.condition;
                quantity = items.quantity;
                const bPrice = condition === "neuf" ? items.price : items.price - 2;
                pPrice = Math.round(bPrice * quantity * 100) / 100;

                stock = prod.stock;
                }
            })
    

        return (
        <div
            key={index}
            className="grid grid-cols-12 border-b border-[#979DD8] gap-x-2 items-center m-[10px]"
        >
            <div className="col-span-2 max-md:col-span-3">
            <img
                src={getImageForProduct(items.id)}
                alt={pName}
                // className="py-[8px]"
            />
            </div>

            <div className="col-span-10 max-md:col-span-9 
            flex items-center lg:justify-between max-md:px-2
            max-lg:flex-wrap gap-y-2">
            <div className="lg:text-center w-[50%] max-lg:w-[75%]">
            {pName} <br />
            <span className="text-sm text-gray-500">
                A l'unité: {unitPrice}€ <br/>
                ({condition === "neuf" ? "Neuf" : "Occasion"})
            </span>
            </div>

            <div className="flex gap-2 items-center max-lg:order-1 max-lg:ml-1 max-lg:mr-3">
                {!shipmt && ( <>
            {stock > quantity ? (
            <div className="mx-auto w-[28px] h-[28px] leading-[25.5px] text-center 
            font-bold text-bdPurple hover:text-bdOrange
            rounded-lg border-solid border-2 border-bdPurple hover:border-bdOrange" 
                 onClick={() => More(items.id, items.condition, quantity, stock)}>

                {/* <img
                src={Plus}
                alt="Plus"
                className="mx-auto text-center hover:brightness-150 active:brightness-50"
                /> */}
                <i className="fa-solid fa-plus align-center cursor-pointer text-sm"></i>

            </div>
            ) : (
            <div disabled={true} className="mx-auto w-[28px] h-[28px] leading-[25.5px] text-center 
            font-bold text-bdPurple hover:text-bdOrange disabled:text-gray-400 disabled:cursor-not-allowed
            rounded-lg border-solid border-2 border-bdPurple hover:border-bdOrange disabled:border-gray-400">
                {/* <img
                src={Plus}
                alt="Plus"
                className="mx-auto text-center brightness-50 cursor-not-allowed"
                /> */}
                <i className="fa-solid fa-plus align-center text-sm"></i>
                
            </div>
            )}
            </>
        )}

            <div className="text-center">{shipmt && <>Quantité: </>}{quantity}</div>
            {!shipmt && ( <>
            {quantity > 1 ? (
            <button className="mx-auto w-[28px] h-[28px] leading-[25.5px] text-center 
            font-bold text-bdPurple hover:text-bdOrange hover:brightness-110 active:brightness-90
            rounded-lg border-solid border-2 border-bdPurple hover:border-bdOrange" 
                 onClick={() => Less(items.id, items.condition, quantity)}>
                {/* <img
                src={Moins}
                alt="Moins"
                className="mx-auto text-center hover:brightness-150 active:brightness-50"
                /> */}
                <i className="fa-solid fa-minus align-center cursor-pointer text-sm"></i>
            </button>
            ) : (
            <button disabled="true" className="mx-auto w-[28px] h-[28px] leading-[25.5px] text-center
            font-bold text-bdPurple hover:text-bdOrange disabled:text-gray-400 disabled:cursor-not-allowed
            rounded-lg border-solid border-2 border-bdPurple hover:border-bdOrange disabled:border-gray-400">
                {/* <img
                src={Moins}
                alt="Moins"
                className="mx-auto text-center brightness-50 cursor-not-allowed"
                /> */}
                <i className="fa-solid fa-minus text-sm"></i>

            </button>
            )}
               </>
        )}
            </div>

            <div className="text-lg font-semibold lg:text-center max-lg:text-right max-lg:w-[25%]">{pPrice}€</div>
        {!shipmt && ( <>
            <div onClick={() => Remove(items.id, items.condition)} className="max-lg:order-2">
            <img
                src={Suppr}
                alt="Supprimer"
                className="mx-auto text-center hover:brightness-50 active:brightness-100"
            />
            </div>
        </>)}
            </div>
        </div>
        );
    }));
}

