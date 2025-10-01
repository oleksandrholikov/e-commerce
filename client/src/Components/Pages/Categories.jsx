import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Breadcrumbs from "../Elements/Breadcrumbs.jsx";
import SkeletonCategories from "../Elements/SkeletonCategories.jsx";
import defaultImg from "@assets/Images/default.jpg";

export default function Categories() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const [images, setImages] = useState([]);
  const [categories, setCategories] = useState([]);
  const [setcategories, setSetCategories] = useState([]);
  const [product, setProduct] = useState("");

  useEffect(() => {
    fetch("http://localhost:8000/products")
      .then((response) => response.json())
      .then((data) => {
        const sortedByViews = data.member;
        setProducts(sortedByViews);
        // console.log(data);
      })
      .catch((error) => console.error(error));
  }, []);

  useEffect(() => {
    fetch(`http://localhost:8000/images`)
      .then((res) => res.json())
      .then((data) => {
        setImages(data.member);
      })
      .catch((err) => console.error(err));
  }, []);

  const getImageForProduct = (productId) => {
    const imageObj = images.find(
      (img) => img.product === `/products/${productId}`
    );
    return imageObj ? imageObj.image : defaultImg;
  };

  useEffect(() => {
    fetch("http://localhost:8000/categories")
      .then((response) => response.json())
      .then((data) => {
        setCategories(data.member);
      })
      .catch((error) => console.error(error));
  }, []);

  const goToProductInfos = (id) => {
    navigate(`/categories/product_infos/${id}`);
  };

  const getProductsForCategory = (categoryProducts) => {
    if (!categoryProducts || !products.length) return [];

    const productIds = categoryProducts.map((productUrl) =>
      productUrl.split("/").pop()
    );
    // console.log(getProductsForCategory);

    return products.filter((product) =>
      productIds.includes(product.id.toString())
    );
  };

  if (!products.length)
    return (
      <>
        <SkeletonCategories />
      </>
    );

  return (
    <>
      <div className="container mx-auto px-1 py-6">
        <div className="flex flex-wrap gap-4 mb-8">
          {categories.map((category) => (
            <a
              key={category.id}
              href={`#category-${category.id}`}
              className="hammersmith-one px-4 py-2 text-gray-200 hover:text-white rounded-lg bg-[#646ad8] hover:bg-gradient-to-r from-[#ff8614] to-[#646ad8] scroll-smooth"
            >
              {category.name}
            </a>
          ))}
        </div>

        {categories.map((category) => {
          const categoryProducts = getProductsForCategory(category.products);
          <Breadcrumbs category={category.name} />;

          return (
            <section
              key={category.id}
              id={`category-${category.id}`}
              className="mb-12"
            >
              <h2 className="hammersmith-one text-2xl font-bold mb-4">
                {category.name}
              </h2>
              {categoryProducts.length > 0 ? (
                <div className="grid grid-cols-2 lg:grid-cols-5 md:grid-cols-4 gap-4">
                  {categoryProducts.map((product) => (
                    <div
                      key={product.id}
                      onClick={() => goToProductInfos(product.id)}
                      className="cursor-pointer group flex flex-col h-full"
                    >
                      <div className="bg-white rounded-md duration-200 shadow-md flex flex-col h-full">
                        <div className="h-60 overflow-hidden">
                          <img
                            src={getImageForProduct(product.id)}
                            alt={product.name}
                            className="w-full h-full rounded-xl object-contain p-2"
                          />
                        </div>
                        <div className="px-4 flex flex-col flex-grow text-center">
                          <h3 className="font-semibold text-sm group-hover:text-[#ff8614] line-clamp-2">
                            {product.name}
                          </h3>
                          <div className="mt-2">
                            <p className="text-gray-600">{product.price} €</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">
                  Pas de livres dans cette section
                  <i className="fa-regular fa-face-frown-open"></i>
                </p>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}
