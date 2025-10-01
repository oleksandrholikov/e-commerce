import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Breadcrumbs from "../Elements/Breadcrumbs.jsx";
import SkeletonPage from "../Elements/SkeletonPage.jsx";
import { motion } from "framer-motion";
import ProductCart from "@elements/CartProduct";

export default function Manga() {
  const [product, setProduct] = useState("");
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/products")
      .then((response) => response.json())
      .then((data) => {
        const mangaProducts = data.member
          // .sort(() => 0.3 - Math.random())
          .filter((product) => product.type.name === "Manga");
        setProducts(mangaProducts);
      })
      .catch((error) => console.error(error));
  }, []);

  if (!products.length) {
    return (
      <>
        <SkeletonPage />
      </>
    );
  }
  return (
    <>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: "100%" }}
        exit={{ y: window.innerWidth }}
        className="flex flex-col w-full"
      >
        <Breadcrumbs product={product.name} />
        <h1 className="text-4xl px-10 mt-4 md:pt-4 hammersmith-one">Mangas</h1>
        <div className="grid grid-cols-1 lg:grid-cols-5 md:grid-cols-3 gap-5 p-10 grow">
          {products.map((product) => (
            <ProductCart key={product.id} product={product} style="sombre" />
          ))}
        </div>
      </motion.div>
    </>
  );
}
