import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import TrendingNow from "../Elements/TrendingNow.jsx";
import Quote from "../Elements/Quote.jsx";
import MysteryBox from "../Elements/MysteryBox.jsx";
import RecAlert from "@elements/RecommanderAlert";
import defaultImg from "@assets/Images/default.jpg";
import { motion, useScroll } from "framer-motion";
import ProductCart from "@elements/CartProduct";
import Comments from "../Elements/Comment.jsx";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const [products, setProducts] = useState([]);
  const [shuffledProducts, setShuffledProducts] = useState([]);
  const [showAlert, setShowAlert] = useState(false);
  const timeoutRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);

  const [reaction, setReaction] = useState(false);
  const [active, setActive] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const { id } = useParams();

  // const [verso, setVerso] = useState('null');

  useEffect(() => {
    fetch("http://localhost:8000/products")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data.member);
        const sortedByViews = data.member
          .filter((product) => typeof product.views === "number")
          .sort((b, a) => b.views - a.views)
          .slice(0, 8);
        setShuffledProducts(sortedByViews);
        // console.log("data^ ",data.member);
      })
      .catch((error) => console.error(error));
  }, []);

  useEffect(() => {
    timeoutRef.current = setTimeout(() => {
      setShowAlert(true);
    }, 300000); // 5 min = 300 000 ms

    return () => clearTimeout(timeoutRef.current);
  }, []);

  useEffect(() => {
    if (!showAlert) {
      timeoutRef.current = setTimeout(() => {
        setShowAlert(true);
      }, 10000); //3000000 ms = 5 min
    }

    return () => clearTimeout(timeoutRef.current);
  }, [showAlert]);
  // let seeImg = 'inline-block';
  // let seeIntro = false;

  // function flipCard(id) {
  //   setVerso(id);
  //   seeImg = 'hidden';
  //   seeIntro = 'flex-item';
  // }

  if (!products.length)
    return (
      <>
        <Quote />
        <TrendingNow />
      </>
    );

  return (
    <>
      <Quote />
      <TrendingNow />
      <MysteryBox />

      <div className="flex flex-col w-full p-3 ">
        <h1 className="text-4xl px-10 pb-10 hammersmith-one">Nos produits</h1>
        <div className="grid grid-cols-1 lg:grid-cols-4 md:grid-cols-3 gap-5 px-12 grow">
          {shuffledProducts.map((product) => (
            <ProductCart key={product.id} product={product} style="sombre" />
          ))}
        </div>
      </div>

      <div className="flex justify-center mt-10 mb-10">
        <a
          href="/produits"
          className="relative inline-flex px-8 py-3 overflow-hidden font-semibold text-[#646ad8] transition-all duration-300 bg-[#D6D8FF] border-2 border-[#646ad8] rounded-lg hover:bg-[#646ad8] hover:text-white group"
        >
          <span className="relative flex items-center gap-2">
            <i className="fa-solid fa-arrow-right transition-transform duration-300 group-hover:translate-x-1"></i>
            Voir tous les produits
          </span>
        </a>
      </div>

      <Comments
      
        active={active}
        // productId={id}
        setActive={setActive}
        setRefresh={setRefresh}
        refresh={refresh}
        style="home"
      />

      <RecAlert showAlert={showAlert} setShowAlert={setShowAlert} />
    </>
  );
}
