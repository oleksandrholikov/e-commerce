import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Close from "@assets/Icone/icon-cross.png";
import { AuthContext } from "@hooks/useContext";

export default function Comments({
  productId,
  setActive,
  active,
  setRefresh,
  refresh,
  style,
}) {
  const [comments, setComments] = useState([]);
  const [commentshome, setCommentsHome] = useState([]);
  const [isLoadingProduct, setIsLoadingProduct] = useState(true);
  const [isLoadingHome, setIsLoadingHome] = useState(true);

  const [newComment, setNewComment] = useState("");
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:8000/comments");
        const data = await res.json();
        // console.log(data.member);
        const filtered = (data.member || []).filter(
          (comment) => comment.product === `/products/${productId}`
        );
        setComments(filtered);
      } catch (error) {
        console.error("Error fetching comments:", error);
      }
      setIsLoadingProduct(false);
    };

    fetchData();
  }, [productId, refresh]);

  useEffect(() => {
    const fetchDataHome = async () => {
      try {
        const resComments = await fetch("http://localhost:8000/comments");
        const dataComments = await resComments.json();

        const resProducts = await fetch("http://localhost:8000/products");
        const dataProducts = await resProducts.json();

        const newestFive = (dataComments.member || [])
          .sort((a, b) => {
            const idA = parseInt(a["@id"]?.split("/").pop(), 10);
            const idB = parseInt(b["@id"]?.split("/").pop(), 10);
            return idB - idA;
          })
          .slice(0, 5);

        const enrichedComments = newestFive.map((comment) => {
          const product = (dataProducts.member || []).find(
            (p) => p["@id"] === comment.product
          );
          const productId = comment.product.split("/").pop();
          return { ...comment, productData: product, productId };
        });

        setCommentsHome(enrichedComments);
      } catch (error) {
        console.error("Error depuis comment.jsx:", error);
      }
      setIsLoadingHome(false);
    };
    fetchDataHome();
  }, []);

  if (
    (style !== "home" && isLoadingProduct) ||
    (style === "home" && isLoadingHome)
  ) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-8 sm:px-6 md:py-8">
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl overflow-hidden ">
          <h2 className="text-2xl text-center text-black px-8 py-6 hammersmith-one">
            Chargement des commentaires...
          </h2>
        </div>
      </div>
    );
  }
  if (style === "home") {
    return (
      <>
        <div className="px-12 grid md:grid-cols-3 lg:grid-cols-2 gap-4 last:py-4">
          {commentshome.map((comment) => (
            <div
              key={comment.id || comment["@id"]}
              className="p-4 bg-white hover:bg-[#646ad8]/20 rounded-lg shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition"
              onClick={() => navigate(`/product_infos/${comment.productId}`)}
            >
              <div className="flex items-start gap-3 p-2 rounded">
                <div className="bg-[#646ad8] rounded-full w-10 h-10 flex-shrink-0 flex items-center justify-center">
                  <span className="text-white text-sm select-none">
                    {comment.user.username.charAt(0).toUpperCase()}
                  </span>
                </div>

                <div className="text-left flex flex-col justify-center w-full">
                  <span className="text-sm font-medium text-gray-800">
                    {comment.user.username}
                  </span>

                  {comment.productData && (
                    <div className="flex items-center gap-3 mt-2">
                      <img
                        src={comment.productData.images?.[0]?.image}
                        alt={comment.productData.name}
                        className="w-12 h-12 object-cover rounded-md border"
                      />
                      <span className="text-sm font-semibold text-indigo-700">
                        {comment.productData.name}
                      </span>
                    </div>
                  )}
                  <p className="text-sm text-black pt-2">{comment.comment}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </>
    );
  } else
    return (
      <>
        <div className="max-w-7xl mx-auto px-6 py-8 sm:px-6 md:py-8">
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl overflow-hidden ">
            <h2 className="text-3xl text-left text-black px-8 pt-6 pb-2 hammersmith-one">
              Commentaires
            </h2>
            <div className="px-12 grid grid-cols-1 gap-4 last:py-4">
              {comments.map((comment) => (
                <div
                  key={comment.id || comment["@id"]}
                  className="p-4 bg-white rounded-lg shadow-sm border border-gray-100 "
                >
                  <div className="flex items-start gap-3 flex p-2 rounded">
                    <div className="bg-[#646ad8] text-white rounded-full w-10 h-10 flex items-center justify-center ">
                      {comment.user.username.charAt(0).toUpperCase()}
                    </div>
                    <div className="text-left flex flex-col justify-center">
                      <span className="text-sm font-medium text-gray-800">
                        {comment.user.username}
                      </span>
                      <div className="flex justify-between gap-7">
                        <div className="text-black font-semibold text-center">
                          <h2 className="text-sm">{comment.comment}</h2>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {style === "home" && commentshome.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <p className="italic font-semibold">
                  Aucun commentaire pour le moment.
                </p>
                <p className="text-sm mt-1">
                  Soyez le premier à donner le vôtre !
                </p>
              </div>
            )}

            {style !== "home" && comments.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <p className="italic font-semibold">
                  Aucun commentaire pour ce produit.
                </p>
                <p className="text-sm mt-1">
                  Soyez le premier à donner le vôtre !
                </p>
              </div>
            )}
          </div>
        </div>
      </>
    );
}