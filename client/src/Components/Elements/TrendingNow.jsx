import { useEffect, useState } from "react";
import ProductCart from "@elements/CartProduct";
import SkeletonPage from "../Elements/SkeletonPage_5.jsx";

export default function TrendingNow() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/products")
      .then((response) => response.json())
      .then((data) => {
        // console.log(data.member);
        const sortedByReduction = data.member
          .filter((product) => typeof product.reduction === "number")
          .sort((a, b) => b.reduction - a.reduction)
          .slice(0, 5);
        setProducts(sortedByReduction);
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
      <div className="flex flex-col w-full bg-[#d6d8ff]">
        <h1 className="hammersmith-one text-4xl font-bold text-gray-900 p-10 ">
          Promotions
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-5 sm:grid-cols-2 gap-5 px-20 sm:px-10 lg:px-30 grow">
          {products.map((product) => (
            <ProductCart key={product.id} product={product} style="blanc" />
          ))}
        </div>
      </div>
    </>
  );
}
