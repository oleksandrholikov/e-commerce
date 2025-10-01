import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import SkeletonPage from "../Elements/SkeletonPage.jsx";
import defaultImg from "@assets/Images/default.jpg";
import ProductCart from "@elements/CartProduct";

export default function TrendingNow() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/products")
      .then((response) => response.json())
      .then((data) => {
        const sortedByViews = data.member
          .filter((product) => typeof product.views === "number")
          .sort((a, b) => b.views - a.views);
        setProducts(sortedByViews);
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
      <div className="flex flex-col w-full">
        <h1 className="text-4xl px-10 mt-4 md:pt-4 hammersmith-one">
          Tendances
        </h1>
        <div className="grid grid-cols-1 lg:grid-cols-5 md:grid-cols-3 gap-5 px-10 grow  p-12 md:p-10">
          {products.map((product) => (
            <ProductCart key={product.id} product={product} style="blanc" />
          ))}
        </div>
      </div>
    </>
  );
}
