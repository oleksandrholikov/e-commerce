// import './style/home.css';
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function MysteryBox() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const [randomBook, setRandomBook] = useState(null);

  const getRandomBook = () => {
    if (!products || products.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * products.length);
    return products[randomIndex];
  };

  const handleRandomBookClick = () => {
    const newRandomBook = getRandomBook();
    setRandomBook(newRandomBook);
    navigate(`/product_infos/${newRandomBook.id}`);
  };

  useEffect(() => {
    fetch("http://localhost:8000/products")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data.member);
        setRandomBook(getRandomBook());
      })
      .catch((error) => console.error(error));
  }, []);

  return (
    <>
      <div className="my-12 relative overflow-hidden shadow-xl">
        <div className="w-full h-96 bg-[url(@assets/Images/bg_mystery.png)] bg-[#282a56]/85 bg-blend-multiply bg-cover bg-center relative ">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center px-5 max-w-2xl">
              <div className="mb-6">
                <span className="text-white text-opacity-80 text-lg mb-2">
                  Notre sélection mystère
                </span>
                <h3 className="text-4xl font-bold text-white mb-4">
                  <span className="text-[#ff8614]">Recommandation </span>
                  Mystère
                </h3>
                <p className="text-white text-opacity-90 text-lg mb-8">
                  Explorez notre choix mystère spécialement choisi pour vous.
                  Une surprise littéraire qui pourrait être votre prochain coup
                  de cœur !
                </p>
              </div>
              <div className="flex justify-center">
                <button
                  onClick={handleRandomBookClick}
                  target="_blank"
                  className="hover:scale-105 rounded-full flex text-center items-center px-6 py-3 bg-white border bg-[#646ad8] hover:bg-[#ff8614] text-[#ff8614] hover:text-white border-[#ff8614] font-medium transition-colors duration-300"
                >
                  <i className="fa-solid fa-circle-question pr-2 text-lg"></i>
                  Découvrir
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
