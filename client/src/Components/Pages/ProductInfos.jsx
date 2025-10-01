import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import Breadcrumbs from "../Elements/Breadcrumbs.jsx";
import SkeletonProductInfos from "../Elements/SkeletonProductInfos.jsx";
import CommentsForm from "../Elements/CommentsForm.jsx";
import Comments from "../Elements/Comment.jsx";
import { AuthContext } from "@hooks/useContext";
import spike from "@assets/Images/spike.png";
import Alert from "../Elements/Alert";
export default function ProductInfos() {
  const { user, loading, favorites, addFavorite, removeFavorite } =
    useContext(AuthContext);
  const { id } = useParams();
  const [product, setProduct] = useState("");
  const [productInfo, setProductInfo] = useState("");
  const [image, setImage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [showAlert, setShowAlert] = useState(false);
  const [categories, setCategories] = useState([]);
  const [productCategory, setProductCategory] = useState(null);
  const [reaction, setReaction] = useState(false);
  const [active, setActive] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const [previewLink, setPreviewLink] = useState(null);
  const [showViewer, setShowViewer] = useState(false);

  const favoriteEntry = favorites.find((f) => f.productId === product.id);
  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const resCategories = await fetch("http://localhost:8000/categories");
        const categoriesData = await resCategories.json();
        setCategories(categoriesData.member);

        const resProduct = await fetch(`http://localhost:8000/products/${id}`);
        const productData = await resProduct.json();
        setProduct(productData);
        // console.log(productData.comments);

        const resImage = await fetch(`http://localhost:8000/images/${id}`);
        const imageData = await resImage.json();
        setImage(imageData.image);

        if (productData.productInfo) {
          // console.log(productData)
          const resInfo = await fetch(
            // `http://localhost:8000${productData.productInfo}`
            `http://localhost:8000/product_infos/${productData.id}`
          );
          const infoData = await resInfo.json();
          setProductInfo(infoData);

          if (infoData.ISBN) {
            const resGoogle = await fetch(
              `https://www.googleapis.com/books/v1/volumes?q=isbn:${infoData.ISBN}`
            );
            const googleData = await resGoogle.json();
            const item = googleData?.items?.[0];
            if (item) {
              setPreviewLink(
                `https://books.google.com/books?id=${item.id}&printsec=frontcover&output=embed`
              );
            }
          }
        }

        setIsLoading(false);
      } catch (err) {
        console.error("Erreur pendant le chargement complet :", err);
      }
    };

    fetchAllData();
  }, [id]);

  useEffect(() => {
    if (categories.length && product) {
      const foundCategory = categories.find((category) =>
        category.products.includes(`/products/${id}`)
      );
      if (foundCategory?.id !== productCategory?.id) {
        setProductCategory(foundCategory);
      }
    }
  }, [categories, product, id]);

  if (isLoading) {
    return (
      <>
        <SkeletonProductInfos />
      </>
    );
  }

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

    console.log(cartItem);

    sessionStorage.setItem("cart", JSON.stringify(cartItem));
  };

  const newPrix = (price, reduction) => {
    // console.log(price, reduction, typeof price, typeof reduction);
    let newPrice = price - (price * reduction) / 100;
    newPrice = newPrice.toFixed(2);

    return newPrice;
  };
  return (
    <>
      <Breadcrumbs product={product.name} />
      <div className="max-w-7xl mx-auto px-6 py-8 sm:px-6 md:py-8">
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl overflow-hidden">
          <div className="relative p-7 md:p-8 lg:p-12 flex gap-8 flex-col lg:flex-row gap-6 md:gap-8">
            <div className="w-full lg:w-1/3 flex flex-col items-center  mb-6 md:mb-8">
              <div className="w-64 h-96 mb-6 rounded-sm overflow-hidden">
                <img
                  title={product.name}
                  src={image || "/img/default.png"}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>

              {/* <div className="flex flex-col space-y-3 w-full max-w-xs">
                <button
                  onClick={() => setShowAlert(true)}
                  target="_blank"
                  className="flex items-center justify-center py-2 px-4 md:px-6 md:py-3 bg-[#ff8614] text-white font-medium rounded-lg transition-all duration-200 hover:bg-gradient-to-r from-[#ff8614] to-[#646ad8]"
                >
                  <i className="fa-brands fa-readme pr-2 text-lg"></i>
                  Lire un extrait
                </button>
              </div> */}
              <div className="flex flex-col space-y-3 w-full max-w-xs">
                {previewLink ? (
                  <button
                    onClick={() => setShowViewer(true)}
                    className="flex items-center justify-center py-2 px-4 md:px-6 md:py-3 bg-[#ff8614] text-white font-medium rounded-lg transition-all duration-200 hover:bg-gradient-to-r from-[#ff8614] to-[#646ad8]"
                  >
                    <i className="fa-brands fa-readme pr-2 text-lg"></i>
                    Lire un extrait
                  </button>
                ) : (
                  <button
                    disabled
                    className="flex items-center justify-center py-2 px-4 md:px-6 md:py-3 bg-gray-300 text-gray-500 font-medium rounded-lg"
                  >
                    <i className="fa-brands fa-readme pr-2 text-lg"></i>
                    Pas d'extrait disponible
                  </button>
                )}
              </div>
            </div>

            <div className="w-full lg:w-2/3">
              <div className="mb-4 md:mb-6">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                  {product.name}
                </h1>
                <div className="flex flex-col md:flex-row md:items-center items-center md:flex-wrap gap-2 md:gap-0 mb-4 md:mb-6">
                  <div className="flex items-center mr-0 md:mr-6">
                    <span className="text-yellow-500 mr-2">
                      <i className="fa-solid fa-star text-xl" />
                    </span>
                    <span className="text-gray-700 font-medium">
                      {product.rating}/5
                    </span>
                  </div>
                  {!product.stock && (
                    <div className="flex items-center  md:mr-6 text-red-500">
                      <i className="fa-solid fa-circle-xmark mr-1 mt-0.5"></i>
                      <span className="font-medium">
                        Victime de son succès - Stock épuisé
                      </span>
                    </div>
                  )}

                  {product.stock < 1 && product.stock > 10 && (
                    <div className="flex items-center  md:mr-6 text-orange-500">
                      <i className="fa-solid fa-circle-exclamation mr-1 mt-0.5"></i>
                      <span className="font-medium">
                        Plus que {product.stock} en stock
                      </span>
                    </div>
                  )}
                  {product.stock <= 20 && product.stock > 10 && (
                    <div className="flex items-center  md:mr-6 text-amber-500">
                      <i className="fa-solid fa-circle-exclamation mr-1 mt-0.5"></i>
                      <span className="font-medium">
                        {product.stock} en stock
                      </span>
                    </div>
                  )}
                  {product.stock > 20 && (
                    <div className="flex items-center md:mr-6 text-green-600">
                      <i className="fa-solid fa-circle-check mr-1 mt-0.5"></i>
                      <span className="font-medium">
                        {product.stock} en stock
                      </span>
                    </div>
                  )}
                  {product.reduction ? (
                    <div className="flex gap-2">
                      <span className="text-3xl font-bold text-gray-900">
                        {newPrix(product.price, product.reduction)} €
                      </span>
                      <span className="text-xl font-bold text-gray-600 line-through self-end">
                        {product.price.toFixed(2)} €
                      </span>
                    </div>
                  ) : (
                    <span className="text-3xl font-bold text-gray-900">
                      {product.price.toFixed(2)} €
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 mb-8">
                {product.available && product.stock > 0 && (
                  <>
                    {product.reduction ? (
                      <>
                        <button
                          className="flex items-center px-6 py-3 bg-[#646ad8] hover:bg-[#ff8614] text-white font-medium rounded-lg transition-colors duration-300"
                          onClick={() => addToCart(product.id, true)}
                        >
                          <i className="fa-solid fa-cart-shopping pt-0.5 pr-2"></i>
                          Neuf - {newPrix(product.price, product.reduction)} €
                        </button>
                        <button
                          className="flex items-center px-6 py-3 bg-[#646ad8] hover:bg-[#ff8614] text-white font-medium rounded-lg transition-colors duration-300"
                          onClick={() => addToCart(product.id, false)}
                        >
                          <i className="fa-solid fa-cart-shopping pt-0.5 pr-2"></i>
                          Occasion -{" "}
                          {newPrix(product.price - 2, product.reduction)} €
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className="flex items-center px-6 py-3 bg-[#646ad8] hover:bg-[#ff8614] text-white font-medium rounded-lg transition-colors duration-300"
                          onClick={() => addToCart(product.id, true)}
                        >
                          <i className="fa-solid fa-cart-shopping pt-0.5 pr-2"></i>
                          Neuf - {product.price.toFixed(2)} €
                        </button>
                        <button
                          className="flex items-center px-6 py-3 bg-[#646ad8] hover:bg-[#ff8614] text-white font-medium rounded-lg transition-colors duration-300"
                          onClick={() => addToCart(product.id, false)}
                        >
                          <i className="fa-solid fa-cart-shopping pt-0.5 pr-2"></i>
                          Occasion - {(product.price - 2).toFixed(2)} €
                        </button>
                      </>
                    )}
                  </>
                )}
                {(!product.available || !product.stock) && (
                  <button className="cursor-not-allowed flex items-center px-6 py-3 bg-[#d6d8ff] text-white font-medium rounded-lg transition-colors duration-300">
                    <i className="fa-regular fa-circle-xmark pt-0.5 pr-2"></i>
                    Article indisponible
                  </button>
                )}
                <button
                  disabled={!user.id}
                  onClick={() => {
                    if (!user.id) return;
                    if (favoriteEntry) {
                      removeFavorite(favoriteEntry.id);
                    } else {
                      addFavorite(product.id);
                    }
                  }}
                  className={`flex items-center px-6 py-3 font-medium rounded-lg transition-colors duration-300
                    ${
                      !user.id
                        ? "cursor-not-allowed bg-gray-300 text-gray-500"
                        : favoriteEntry
                        ? "bg-red-500 text-white hover:bg-red-600"
                        : "bg-[#646ad8] text-white hover:bg-[#ff8614]"
                    }`}
                >
                  <i className="fa-regular fa-bookmark pt-0.5 pr-2"></i>
                  {!user.id
                    ? "Connectez-vous"
                    : favoriteEntry
                    ? "Retirer des favoris"
                    : "Ajouter à mes livres"}
                </button>

                <button
                  onClick={() => setActive(true)}
                  className="flex items-center px-6 py-3 bg-white border border-bg-[#ff8614] hover:bg-gray-100 text-gray-700 font-medium rounded-lg transition-colors duration-300"
                >
                  <i className="fa-solid fa-comment-dots pt-0.5 pr-2"></i>
                  Avis
                </button>
              </div>

              <div className="bg-white rounded-lg p-4 md:p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-300">
                  Détails du livre
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                  <div className="flex">
                    <span className="text-gray-600 font-medium w-32">
                      Auteur :
                    </span>
                    <span className="text-gray-800">{productInfo.author}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-600 font-medium w-32">
                      Pages :
                    </span>
                    <span className="text-gray-800">{productInfo.pages}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-600 font-medium w-32">
                      ISBN :
                    </span>
                    <span className="text-gray-800">{productInfo.ISBN}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-600 font-medium w-32">
                      Publication :
                    </span>
                    <span className="text-gray-800">
                      {new Date(productInfo.published).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-600 font-medium w-32">
                      Taille :
                    </span>
                    <span className="text-gray-800">{productInfo.size}</span>
                  </div>
                  {productCategory ? (
                    <div className="flex">
                      <span className="text-gray-600 font-medium w-32">
                        Catégorie :
                      </span>
                      <span className="text-gray-800">
                        {productCategory.name}
                      </span>
                    </div>
                  ) : (
                    <p className="text-gray-600 font-medium w-32">
                      Aucune categorie
                    </p>
                  )}
                </div>

                {productInfo.bio && (
                  <div className="mt-6">
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">
                      Résumé :
                    </h4>
                    <p className="text-gray-700 leading-relaxed">
                      {productInfo.bio}
                    </p>
                  </div>
                )}
              </div>
            </div>
            {product.reduction && (
              <>
                <div className="flex absolute top-5 left-9 items-center justify-center w-32 aspect-square  mr-2 text-white p-1">
                  <img src={spike} alt="" />
                  <span className="absolute text-4xl">
                    -{product.reduction}%
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <CommentsForm
        active={active}
        productId={id}
        setActive={setActive}
        setRefresh={setRefresh}
      />

      <Comments
        active={active}
        productId={id}
        setActive={setActive}
        setRefresh={setRefresh}
        refresh={refresh}
      />

      {/* <Alert
        show={showAlert}
        title="Information"
        message="L'extrait sera bientôt disponible !"
        confirmText="OK"
        cancelText="Être notifier"
        onConfirm={() => console.log("Confirmé")}
        onClose={() => setShowAlert(false)}
      /> */}

      {showViewer && previewLink && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
          <div className="relative w-11/12 md:w-3/4 lg:w-2/3 h-[80vh] bg-white rounded-lg shadow-lg overflow-hidden">
            <button
              onClick={() => setShowViewer(false)}
              className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center"
            >
              ✕
            </button>
            <iframe
              src={previewLink}
              title="Google Book Preview"
              className="w-full h-full"
              frameBorder="0"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </>
  );
}
