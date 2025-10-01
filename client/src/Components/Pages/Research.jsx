
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import defaultImg from "@assets/Images/default.jpg";



export default function Search() {
    const [genres, setGenres] = React.useState([]);
    const navigate = useNavigate();
    let params = useParams();
    const [results, setResults] = React.useState([]);
    const [genre, setGenre] = React.useState('');
    const [googleImages, setGoogleImages] = React.useState({});
    const [images, setImages] = React.useState([]);

    
    // params.pattern

    React.useEffect(() => {
        fetch('http://localhost:8000/categories')
            .then((response) => response.json())
            .then((data) => {
                // console.log(data.member);
                setGenres(data.member);
            })
            .catch((error) => console.error(error));
    }, [])
        // console.log(genres)

    React.useEffect(() => {

        let url = `http://localhost:8000/products?name=${params.pattern}`;
        if(genre){
            url += `&categories.name=${genre}`;
        }

        fetch(url)
            .then((response) => response.json())
            .then((data) => {
                setResults(data.member);
                // console.log(results);
            })
            .catch((error) => console.error(error));
    }, [params.pattern, genre])

    // React.useEffect(() => {
    //     results.forEach((product) => {
    //       if (product.productInfo) {
    //         fetch(`http://localhost:8000${product.productInfo}`)
    //           .then((res) => res.json())
    //           .then((info) => {
    //             if (info?.ISBN) {
    //               fetch(
    //                 `https://www.googleapis.com/books/v1/volumes?q=isbn:${info.ISBN}`
    //               )
    //                 .then((res) => res.json())
    //                 .then((data) => {
    //                   const volumeInfo = data?.items?.[0]?.volumeInfo;
    //                   if (volumeInfo?.imageLinks?.thumbnail) {
    //                     setGoogleImages((prev) => ({
    //                       ...prev,
    //                       [product.id]: volumeInfo.imageLinks.thumbnail.replace(
    //                         "http://",
    //                         "https://"
    //                       ),
    //                     }));
    //                   }
    //                 });
    //             }
    //           })
    //           .catch((err) => console.error("Erreur:", err));
    //         }
    //     });
    // }, [results]);

    React.useEffect(() => {
    fetch(`http://localhost:8000/images`)
      .then((res) => res.json())
      .then((data) => {
        setImages(data.member);
        //  console.log(data);
      })
      .catch((err) => console.error(err));
    }, []);

    const getImageForProduct = (productId) => {
      const imageObj = images.find(
        (img) => img.product === `/products/${productId}`
      );
      return imageObj ? imageObj.image : defaultImg;
    };

    return (
      <>
        <div className="flex flex-col w-full">
          <h1 className="text-4xl p-10">Ma recherche : "{params.pattern}"</h1>
          <div className="px-10">
            <label className="text-lg" htmlFor="genre">
              Genre :{" "}
            </label>
            <select
              onChange={(e) => {
                setGenre(e.target.value);
              }}
              className="w-fit m-auto"
              name="genre"
              id="genre"
              defaultValue=""
            >
              {genres.map((genre) => (
                <option>{genre.name}</option>
              ))}
              <option value=""></option>
            </select>
          </div>
          {results && (
            <div className="grid grid-cols-4 gap-5 p-10 grow">
              {results.map((product) => (
                <div
                  key={product.id}
                  onClick={() => navigate(`/product_infos/${product.id}`)}
                  className="cursor-pointer"
                >
                  <div className="flex py-5 flex-col justify-center items-center gap-2 hover:scale-105 transition rounded-md duration-200 shadow-md shadow-black/30">
                    <img
                      // src={
                      //     product.images ||
                      //     googleImages[product.id] ||
                      //     "/placeholder.jpg"
                      // }
                      src={getImageForProduct(product.id)}
                      alt={product.name}
                      className="w-50 h-50 rounded-md shadow-md shadow-neutral-800"
                    />
                    <ul className="flex flex-col justify-center items-center">
                      <li>$ {product.price}</li>
                      <li>Rating: {product.rating}</li>
                    </ul>
                    <a
                      href={`/product_infos/${product.id}`}
                      className="text-sm text-blue-300 hover:underline mt-2"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/product_infos/${product.id}`);
                      }}
                    >
                      Voir plus
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
          {!results.length && (
            <p className="text-2xl text-center py-2">
              Nous n'avons trouvé aucun livre intitulé "{params.pattern}".
            </p>
          )}
        </div>
      </>
    );
}