import React, { useState, useEffect } from "react";
import defaultImg from "@assets/Images/default.jpg";
import spike from "@assets/Images/spike.png";
import { useNavigate } from "react-router-dom";
import { motion, useScroll } from "framer-motion";

export default function ProductCart({ product, style = "sombre" }) {
  const [images, setImages] = useState([]);
  const navigate = useNavigate();

  const goToProductInfos = (id) => {
    navigate(`/product_infos/${id}`);
  };
  const intro = (bio) => {
    let shorten = bio.substring(0, 56);
    shorten += "...";
    return shorten;
  };

  const shortname = (proName) => {
    let shorten = proName.substring(0, 19);
    shorten += "...";
    return shorten;
  };
  const newPrix = (price, reduction) => {
    // console.log(price, reduction, typeof(price), typeof(reduction));
    let newPrice = price - (price * reduction) / 100;
    newPrice = newPrice.toFixed(2);

    return newPrice;
  };

  const addToCart = (id_product, isNew) => {
    let cartItem = JSON.parse(sessionStorage.getItem("cart")) || [];
    let condition = isNew ? "neuf" : "occasionnelle";

    const existingIndex = cartItem.findIndex(
      (item) => item.id === id_product && item.condition === condition
    );

    let finalPrice = product.price;
    if (product.reduction) {
      finalPrice = newPrix(product.price, product.reduction);
    }
    if (!isNew) {
      finalPrice = newPrix(product.price - 2, product.reduction);
    }

    if (existingIndex !== -1) {
      cartItem[existingIndex].quantity += 1;
    } else {
      const newProduct = {
        id: product.id,
        quantity: 1,
        condition: condition,
        price: parseFloat(finalPrice),
      };
      cartItem.push(newProduct);
    }

    sessionStorage.setItem("cart", JSON.stringify(cartItem));
  };

  if (style === "sombre" && !product.reduction) {
    return (
      <div
        key={product.id}
        // onMouseOver={() => {
        //   seeIntro = true;
        // }}
        onClick={() => goToProductInfos(product.id)}
        className="cursor-pointer group"
      >
        <div
          className="flex bg-[#979dd8] py-3 flex-col justify-center items-center gap-2 hover:scale-105 transition
        rounded-md duration-200 h-full shadow-sm hover:shadow-lg"
        >
          <div className="w-full flex justify-center">
            <img
              src={product.images?.[0]?.image || defaultImg}
              alt={product.name}
              className="w-40 h-56 mx-10 rounded"
            />
          </div>

          <div className="flex flex-col justify-center items-center px-2">
            <div className="text-black font-semibold group-hover:text-white text-center">
              <h2 className="text-base line-clamp-1 mb-2">{product.name}</h2>
              <div className="text-sm italic h-12 overflow-hidden mb-2">
                {product.productInfo.bio.length > 60
                  ? intro(product.productInfo.bio)
                  : product.productInfo.bio}
              </div>
            </div>
            <div className="flex justify-between items-center gap-7">
              <span className="text-center">
                <i className="fa-solid fa-star text-gray-700 group-hover:text-white" />
                <span className="text-base md:text-lg pl-1 text-gray-700 font-medium">
                  {product.rating}/5
                </span>
              </span>
              <span className="text-2xl md:text-xl font-bold group-hover:text-white text-gray-300">
                {product.price.toFixed(2)} €
              </span>
            </div>
          </div>
          <button
            disabled={!product.stock || product.stock <= 0}
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product.id, true);
            }}
            className={`absolute bottom-3 translate-y-5 group-hover:opacity-100 group-hover:translate-y-0 
    flex items-center px-6 py-2 font-medium rounded-lg transition-all duration-300
    ${
      !product.stock || product.stock <= 0
        ? "bg-gray-400 text-gray-200 cursor-not-allowed opacity-0"
        : "bg-[#646ad8] hover:bg-[#ff8614] text-white opacity-0 "
    }`}
          >
            <i className="fa-solid fa-cart-shopping pt-0.5 pr-2"></i>
            {product.stock && product.stock > 0
              ? "Ajouter au panier"
              : "Rupture de stock"}
          </button>
        </div>
      </div>
    );
  } else if (style === "sombre" && product.reduction) {
    return (
      <div
        key={product.id}
        // onMouseOver={() => {
        //   seeIntro = true;
        // }}
        onClick={() => goToProductInfos(product.id)}
        className="cursor-pointer group"
      >
        <div
          className="flex relative bg-[#979dd8] py-3 group flex-col justify-center items-center gap-2  hover:scale-105 transition
          rounded-md duration-200 shadow-sm hover:shadow-lg"
        >
          <div className="w-full flex justify-center">
            <img
              src={product.images?.[0]?.image || defaultImg}
              alt={product.name}
              className="w-40 h-56 mx-10 rounded"
            />
          </div>
          <div className="flex flex-col justify-center items-center ">
            <div className="text-black font-semibold group-hover:text-white text-center">
              <h2 className="text-base line-clamp-1 mb-2">{product.name}</h2>
              <div className="text-sm italic h-12 overflow-hidden mb-2">
                {product.productInfo.bio.length > 60
                  ? intro(product.productInfo.bio)
                  : product.productInfo.bio}
              </div>
            </div>

            <div className="flex justify-between items-center gap-4 ">
              <span className="text-center">
                <i className="fa-solid fa-star text-gray-700 group-hover:text-white" />
                <span className="text-base md:text-lg pl-1 text-gray-700 font-medium">
                  {product.rating}/5
                </span>
              </span>
              <div className="flex gap-2 items-center">
                <span className="text-xl font-bold group-hover:text-white text-gray-300">
                  {newPrix(product.price, product.reduction)} €
                </span>
                <span className="text-base italic text-gray-300 line-through self-end">
                  {product.price.toFixed(2)} €
                </span>
              </div>
            </div>
          </div>
          <button
            disabled={!product.stock || product.stock <= 0}
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product.id, true);
            }}
            className={`absolute bottom-3 translate-y-5 group-hover:opacity-100 group-hover:translate-y-0 
    flex items-center px-6 py-2 font-medium rounded-lg transition-all duration-300
    ${
      !product.stock || product.stock <= 0
        ? "bg-gray-400 text-gray-200 cursor-not-allowed opacity-0"
        : "bg-[#646ad8] hover:bg-[#ff8614] text-white opacity-0 "
    }`}
          >
            <i className="fa-solid fa-cart-shopping pt-0.5 pr-2"></i>
            {product.stock && product.stock > 0
              ? "Ajouter au panier"
              : "Rupture de stock"}
          </button>
          <div className="flex absolute animate-bounce-in top-0 left-0 items-center justify-center w-24 aspect-square mr-2 text-white p-1">
            <img src={spike} alt="" className="animate-pulse" />
            <span className="absolute text-2xl"> -{product.reduction}% </span>
          </div>
        </div>
      </div>
    );
  } else if (style === "blanc" && !product.reduction) {
    return (
      <motion.div
        initial={{ opacity: 0, rotate: 0, y: 50 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
        whileHover={{ rotate: 0.1 }}
        viewport={{ once: true, margin: "0px 0px -100px 0px", amount: 0.1 }}
        transition={{
          duration: 0.6,
          // ease: "easeOut",
          type: "spring",
          stiffness: 100,
          damping: 6,
          mass: 0.6,
          bounce: 0.4,
        }}
        key={product.id}
        onClick={() => goToProductInfos(product.id)}
        className="cursor-pointer group"
      >
        <div
          className="flex bg-white py-5 group flex-col justify-center items-center gap-2 hover:scale-10 duration-600 ease-in-out
      transition rounded-md duration-200 shadow-sm hover:shadow-lg"
        >
          <img
            src={product.images?.[0]?.image || defaultImg}
            alt={product.name}
            className="w-54 h-60 mx-10 rounded"
          />
          <ul className="flex flex-col justify-center items-center">
            <li className="text-black font-semibold text-center text-base line-clamp-1 mb-2 group-hover:text-[#ff8614]">
              {product.name}
            </li>

            <div className="flex justify-between items-center mt-3 gap-5">
              <span className="text-center">
                <i className="fa-solid fa-star text-gray-700 group-hover:text-[#ff8614]" />
                <span className="pl-1 text-gray-700 font-medium">
                  {product.rating}/5
                </span>
              </span>
              <span className="text-xl font-bold text-[#ff8614]">
                {product.price.toFixed(2)} €
              </span>
            </div>
          </ul>
          <button
            disabled={!product.stock || product.stock <= 0}
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product.id, true);
            }}
            className={`absolute bottom-3 translate-y-5 group-hover:opacity-100 group-hover:translate-y-0 
    flex items-center px-6 py-2 font-medium rounded-lg transition-all duration-300
    ${
      !product.stock || product.stock <= 0
        ? "bg-gray-400 text-gray-200 cursor-not-allowed opacity-0"
        : "bg-[#646ad8] hover:bg-[#ff8614] text-white opacity-0 "
    }`}
          >
            <i className="fa-solid fa-cart-shopping pt-0.5 pr-2"></i>
            {product.stock && product.stock > 0
              ? "Ajouter au panier"
              : "Rupture de stock"}
          </button>
        </div>
      </motion.div>
    );
  } else if (style === "blanc" && product.reduction) {
    return (
      <>
        <motion.div
          initial={{ opacity: 0, rotate: 0, y: 50 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
          whileHover={{ rotate: 0.1 }}
          viewport={{ once: true, margin: "0px 0px -100px 0px", amount: 0.1 }}
          transition={{
            duration: 0.6,
            // ease: "easeOut",
            type: "spring",
            stiffness: 100,
            damping: 6,
            mass: 0.6,
            bounce: 0.4,
          }}
          key={product.id}
          onClick={() => goToProductInfos(product.id)}
          className="cursor-pointer group relative"
        >
          <div
            className="flex relative bg-white py-5 flex-col justify-center items-center gap-2
      hover:scale-105 transition duration-300 rounded-md shadow-sm hover:shadow-lg"
          >
            <img
              src={product.images?.[0]?.image || defaultImg}
              alt={product.name}
              className="w-54 h-60 mx-10 w-40 rounded"
            />

            <ul className="flex flex-col justify-center items-center">
              <li className="text-black font-semibold text-center text-base line-clamp-1 mb-2 group-hover:text-[#ff8614]">
                {product.name}
              </li>
              <div className="flex justify-between items-center mt-3 gap-5">
                <span className="text-center">
                  <i className="fa-solid fa-star text-gray-700 group-hover:text-[#ff8614]" />
                  <span className="pl-1 text-gray-700 font-medium">
                    {product.rating}/5
                  </span>
                </span>
                <div className="flex gap-2 items-center">
                  <span className="text-xl font-bold text-[#ff8614]">
                    {newPrix(product.price, product.reduction)} €
                  </span>
                  <span className="text-base text-gray-400 line-through self-end">
                    {product.price.toFixed(2)} €
                  </span>
                </div>
              </div>
              <button
                disabled={!product.stock || product.stock <= 0}
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(product.id, true);
                }}
                className={`absolute bottom-3 translate-y-5 group-hover:opacity-100 group-hover:translate-y-0 
    flex items-center px-6 py-2 font-medium rounded-lg transition-all duration-300
    ${
      !product.stock || product.stock <= 0
        ? "bg-gray-400 text-gray-200 cursor-not-allowed opacity-0"
        : "bg-[#646ad8] hover:bg-[#ff8614] text-white opacity-0 "
    }`}
              >
                <i className="fa-solid fa-cart-shopping pt-0.5 pr-2"></i>
                {product.stock && product.stock > 0
                  ? "Ajouter au panier"
                  : "Rupture de stock"}
              </button>
            </ul>
          </div>

          <div className="flex absolute top-0 left-0 items-center justify-center w-24 aspect-square text-white p-1">
            <img src={spike} alt="" className="animate-pulse" />
            <span className="absolute text-2xl"> -{product.reduction}% </span>
          </div>
        </motion.div>
      </>
    );
  }
}
