import { useEffect, useState } from "react";
import Breadcrumbs from "../Elements/Breadcrumbs.jsx";
import SkeletonPage from "../Elements/SkeletonPage.jsx";
import { motion } from "framer-motion";
import ProductCart from "@elements/CartProduct";

export default function Livres() {
  const [products, setProducts] = useState([]);
  const [product, setProduct] = useState("");

  useEffect(() => {
    fetch("http://localhost:8000/products")
      .then((response) => response.json())
      .then((data) => {
        const products = data.member.filter(
          (product) => product.type.name === "Livre"
        );
        setProducts(products);
        console.log(data.member);
      })
      .catch((error) => console.error(error));
  }, []);

  if (!products.length)
    return (
      <>
        <SkeletonPage />
      </>
    );

  return (
    <>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: "100%" }}
        exit={{ y: window.innerWidth }}
        // transition={{ duration: 0.6}}
        className="flex flex-col w-full bg-[#d6d8ff]"
      >
        <Breadcrumbs product={product.name} />
        
        <h1 className="text-4xl px-10 mt-4 md:pt-4 hammersmith-one">Livres</h1>
        <div className="grid grid-cols-1 lg:grid-cols-5 md:grid-cols-3 gap-5 p-12 md:p-10 grow">
          {products.map((product) => (
            <ProductCart key={product.id} product={product} style="sombre" />
          ))}
        </div>
      </motion.div>
    </>
  );
}
