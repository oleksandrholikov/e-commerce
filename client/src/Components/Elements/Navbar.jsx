import "../style/home.css";
import React, { useContext, useState, useRef, useEffect } from "react";
import { useNavigate, useLocation, Form, Link } from "react-router-dom";
import logo from "@assets/Icone/1.png";
import Icone from "@assets/Icone/iconamoon_profile-fill.png";
import Cart from "@assets/Icone/mdi_cart-outline.png";
import DropDownMenu from "@elements/DropDownProfile";
import { AuthContext } from "@hooks/useContext";
import defaultImg from "@assets/Images/default.jpg";
import testLogo from "@assets/Images/testLogo.png";

export default function Navbar(reaction) {
  if (window.location.href === "http://localhost:5173/inscription") return null;
  if (window.location.href === "http://localhost:5173/connexion") return null;

  const { user, userLogOut } = useContext(AuthContext);
  const navigate = useNavigate();
  const [search, setSearch] = React.useState("");
  const [image, setImage] = React.useState("");
  const [sugg, setSugg] = React.useState([]);
  const [HoverCart, setHoverCart] = React.useState(false);
  const [cartProducts, setCartProducts] = React.useState([]);
  const [products, setProducts] = React.useState([]);
  let showSugg = search.length ? "block" : "hidden";
  let showCart = HoverCart ? "block" : "hidden";
  const suggActive = showSugg == "block" ? "bg-white rounded-t-3xl" : "";
  const [openProfileMenu, setOpenProfileMenu] = useState(false);
  const [images, setImages] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [refresh, setRefresh] = useState(false);
  const pickerRef = useRef(null);

  React.useEffect(() => {
    fetch(`http://localhost:8000/images`)
      .then((res) => res.json())
      .then((data) => {
        setImages(data.member);
        // console.log(data);
      })
      .catch((err) => console.error(err));
  }, []);

  React.useEffect(() => {
    let tPrice = 0;
    const cartItem = JSON.parse(sessionStorage.getItem("cart")) || [];
    cartItem.forEach((item) => {
      const prod = products.find((p) => p.id === item.id);
      if (prod) {
        const itemPrice =
          item.condition === "neuf" ? item.price : item.price - 2;
        tPrice += Math.round(itemPrice * item.quantity * 100) / 100;
      }
    });
    setTotalPrice(tPrice);
  }, [HoverCart, products]);

  function fetchSugg() {
    fetch(`http://localhost:8000/products?name=${search}`)
      .then((res) => res.json())
      .then((data) => {
        const products = data.member.map((product) => product);
        setSugg(products);
      })
      .catch((error) => console.error(error));
  }

  function getImage(image) {
    setImage(image);
    // console.log(image)
    // fetch(`http://localhost:8000${image}`)
    //   .then((res) => res.json())
    //   .then((data) => {
    //     console.log(data.image)
    //     setImage(data.image);
    //   })
    //   .catch((err) => console.error(err));
  }

  React.useEffect(() => {
    const getSuggestions = setTimeout(fetchSugg, 500);
    return () => clearTimeout(getSuggestions);
  }, [search]);

  const handleChange = (e) => {
    setImage("");
    setSearch(e.target.value);
    // console.log(sugg)
  };

  const handleSubmit = () => {
    if (search) {
      navigate(`/lookFor/${search}`);
    }
  };

  window.onclick = () => {
    // let searchBar = document.getElementById('searchBar');
    // let temp = search;
    setSearch("");
    // searchBar.value = temp;
  };

  React.useEffect(() => {
    // const cartItems = Object.keys(sessionStorage).map((id) => {
    //   return {
    //     id: id,
    //     quantity: sessionStorage.getItem(id),
    //   };
    // });
    const cartItems = JSON.parse(sessionStorage.getItem("cart")) || [];

    setCartProducts(cartItems);
  }, [reaction, refresh]);

  React.useEffect(() => {
    setRefresh((prev) => !prev);
  }, []);

  React.useEffect(() => {
    fetch("http://localhost:8000/products")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data.member);
        // console.log(data.member.stock);
      })
      .catch((error) => console.error(error));
  }, []);

  const getImageForProduct = (productId) => {
    const imageObj = images.find(
      (img) => img.product === `/products/${productId}`
    );
    return imageObj ? imageObj.image : defaultImg;
  };

  const handleRandomBookClick = () => {
    navigate(`/panier`);
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (pickerRef.current && !pickerRef.current.contains(event.target)) {
        setOpenProfileMenu(false);
      }
    }

    if (openProfileMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [openProfileMenu]);

  return (
    <div>
      <div className="flex flew_wrap justify-between items-center px-[5%] py-2">
        <div className="w-[15%] min-w-[80px] text-left">
          <a href="/">
            <img
              src={testLogo}
              alt="Logo site Here"
              className="w-auto h-[80px]"
            />
          </a>
        </div>

        {/* <div className="flex items-center gap-6 w-[70%] justify-end"> */}
        <div
          className={`relative w-[60%] min-w-[150px] max-w-[500px] p-1 md:p-3 ${suggActive}`}
        >
          <div className="relative mx-auto max-w-[320px]">
            {/* <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 text-lg">
              <i className="fa-solid fa-magnifying-glass"></i>
            </span> */}
            <input
              onChange={handleChange}
              value={search}
              type="text"
              id="searchBar"
              name="recherche"
              placeholder="Recherche"
              className="w-full pl-4 pr-4 py-2 border-2 border-[#FF8614] rounded-full focus:outline-none focus:ring-4 focus:ring-[#FF861455]"
            />
            <button
              className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-[#FF8614] text-lg text-black py-2 px-2.5 rounded-full active:ring-[#FF861455] active:ring-4"
              onClick={handleSubmit}
              type="submit"
            >
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>
          </div>
          <div
            className={`${showSugg} z-[5] rounded-b-3xl pt-3 pb-5 bg-white w-full min-w-[320px] absolute top-[65px] left-0 shadow-lg`}
          >
            {sugg.length != 0 && (
              <div className="flex h-[280px]">
                {image && (
                  <div className="w-1/3 self-center">
                    <img src={image} />
                  </div>
                )}
                <ul className="grow overflow-y-scroll">
                  {sugg.map((product) => {
                    return (
                      <li
                        key={product.id}
                        className="px-5 py-1 hover:bg-[#646AD8] hover:text-white transition-all duration-150 ease-in"
                        onMouseOver={() => getImage(product.images[0].image)}
                      >
                        <Link
                          to={`/product_infos/${product.id}`}
                          className="inline-block w-full"
                          onClick={() => {
                            setSearch("");
                          }}
                        >
                          <span className="align-middle font-medium">
                            {product.name}
                          </span>
                          <br />
                          {product.price.toFixed(2)}€
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
            {!sugg.length && (
              <p className="px-5 py-1 text-center text-[#aaa]">
                Aucun résultat trouvé !
              </p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <a href="/panier" className="relative">
            <img
              src={Cart}
              alt="Cart"
              className="w-[30px] md:w-[40px] h-auto"
              onMouseOver={() => {
                setHoverCart(true);
              }}
              onMouseOut={() => {
                setHoverCart(false);
              }}
            />
            {cartProducts.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#646ad8] text-white text-xs px-2 py-1 rounded-full font-bold">
                {cartProducts.length}
              </span>
            )}
          </a>
          <div
            className={`z-[1] border border-black rounded-3xl bg-white p-[10px] ${showCart} absolute top-[70px] right-[50px] w-[500px] h-[200px] overflow-y-scroll`}
            onMouseOver={() => {
              setHoverCart(true);
            }}
            onMouseOut={() => {
              setHoverCart(false);
            }}
          >
            {cartProducts.length === 0 ? (
              <div className="flex justify-center items-center hammersmith-one z-50">
                Votre panier est vide
              </div>
            ) : (
              cartProducts.map((items, index) => {
                let pName = "";
                let quantity = items.quantit;
                let pPrice = 0;
                let condition = "neuf";

                products.map((prod) => {
                  if (prod.id == items.id) {
                    pName = prod.name;
                    const cartItem = JSON.parse(sessionStorage.getItem("cart"));
                    cartItem && cartItem.map((item) => {
                      if (
                        item.id === items.id &&
                        item.condition === items.condition
                      ) {
                        condition = item.condition;
                        quantity = item.quantity;
                        const bPrice =
                          condition === "neuf" ? item.price : item.price - 2;
                        pPrice = Math.round(bPrice * quantity * 100) / 100;
                      }
                    });
                  }
                });
                return (
                  <div
                    key={index}
                    className="grid grid-cols-8 justify-between items-center p-2 border-b"
                  >
                    <img
                      src={getImageForProduct(items.id)}
                      alt={pName}
                      className="col-span-1 rounded"
                    />
                    <span className="col-span-4 text-center">
                      {pName} ({condition})
                    </span>
                    <span className="text-center">x {quantity}</span>
                    <span className="col-span-2 text-center">= {pPrice}€</span>
                  </div>
                );
              })
            )}
            {cartProducts.length > 0 && (
              <div className="flex  justify-between items-center  gap-5 pt-[5px] z-[5]">
                <div>Total : {Math.round(totalPrice * 100) / 100}€</div>
                <button
                  onClick={handleRandomBookClick}
                  className="w-full mt-4 flex justify-center items-center px-6 py-3 bg-[#646ad8] hover:bg-[#ff8614] text-white font-medium rounded-lg transition-colors duration-200 ease-in-out"
                >
                  <i className="fa-solid fa-cart-shopping pt-0.5 pr-2"></i>
                  <span className="pl-2">Voir mon panier</span>
                </button>
              </div>
            )}
          </div>
          <div ref={pickerRef}>
            <img
              src={Icone}
              alt="User"
              className="w-[30px] md:w-[40px] h-auto cursor-pointer"
              onClick={() => setOpenProfileMenu((prev) => !prev)}
            />
            {openProfileMenu && <DropDownMenu />}
          </div>
        </div>
      </div>
      <div className="flex hammersmith-one">
        <a
          href="/categories"
          className="text-black w-[20%] text-center py-[10px] bg-[#979DD8] hover:bg-[#646AD8] hover:text-white transition-all duration-500 ease-in-out text-sm md:text-xl lg:text-lg"
        >
          Catégories
        </a>

        <a
          href="/livres"
          className="text-black w-[20%] text-center py-[10px] bg-[#979DD8] hover:bg-[#646AD8] hover:text-white transition-all duration-500 ease-in-out text-sm md:text-xl lg:text-lg"
        >
          Livres
        </a>
        <a
          href="/mangas"
          className="text-black w-[20%] text-center py-[10px] bg-[#979DD8] hover:bg-[#646AD8] hover:text-white transition-all duration-500 ease-in-out text-sm md:text-xl lg:text-lg"
        >
          Mangas
        </a>

        <a
          href="/populaires"
          className="text-black w-[20%] text-center py-[10px] bg-[#979DD8] hover:bg-[#646AD8] hover:text-white transition-all duration-500 ease-in-out text-sm md:text-xl lg:text-lg"
        >
          Populaires
        </a>
        <a
          href="/accessoires"
          className="text-black w-[20%] text-center py-[10px] bg-[#979DD8] hover:bg-[#646AD8] hover:text-white transition-all duration-500 ease-in-out text-sm md:text-xl lg:text-lg"
        >
          Accessoires
        </a>
      </div>
    </div>
  );
}
