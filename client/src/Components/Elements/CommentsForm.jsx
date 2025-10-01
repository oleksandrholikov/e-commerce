import { useEffect, useRef, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Close from "@assets/Icone/icon-cross.png";
import { AuthContext } from "@hooks/useContext";
import EmojiPicker from "emoji-picker-react";
import { Emoji } from "emoji-picker-react";

export default function Comments({ productId, setActive, active, setRefresh }) {
  const navigate = useNavigate();
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [newComment, setNewComment] = useState("");
  const [data, setData] = useState({});
  const { user } = useContext(AuthContext);
  const [showPicked, setShowPicked] = useState(false);
  const pickerRef = useRef(null);
  // console.log("heyloe");
  // console.log("i'm", user);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:8000/comments");
        const data = await res.json();

        const filtered = (data.member || []).filter(
          (comment) => comment.product === `/products/${productId}`
        );

        setComments(filtered);
      } catch (error) {
        console.error("Error fetching comments:", error);
      }
      setIsLoading(false);
    };

    fetchData();
  }, [productId]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (pickerRef.current && !pickerRef.current.contains(event.target)) {
        setShowPicked(false);
      }
    }

    if (showPicked) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showPicked]);

  // console.log("il faut etre co", user);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      console.log("❌ Vous devez être connecté pour commenter !");
      return;
    }

      if (!newComment.trim()) {
        alert("❌ Le commentaire ne peut pas être vide.");
        return;
      }
    // console.log("voila qui je suis", user);

    const preparedData = {
      comment: newComment,
      product: `/products/${productId}`,
      user: `/users/${user.id}`,
    };

    try {
      const res = await fetch("http://127.0.0.1:8000/comments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(preparedData),
      });

      const responseData = await res.json();

      if (!res.ok) {
        console.error("❌ API error:", responseData);
        alert("❌ " + (responseData["hydra:description"] || "Erreur"));
        return;
      }
      setComments((prev) => [...prev, responseData]);

      // alert("✅ Commentaire ajouté !");
      setNewComment("");
      setActive(false);
      setRefresh((prev) => !prev);
    } catch (err) {
      console.error("Erreur requête:", err);
    }
  };

  if (!active) return null;
  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 z-10 flex items-center justify-center">
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl overflow-hidden w-full max-w-2xl mx-6">
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl overflow-hidden">
            <div className="flex justify-between px-8 pt-6 ">
              <h2 className="text-2xl text-center text-black mb-2 hammersmith-one">
                Ajouter un avis
              </h2>

              <div
                className="flex size-7 hover:cursor-pointer hover:bg-slate-100 hover:rounded-[50%] hover:bg-indigo-100 hover:scale-105"
                onClick={() => setActive(false)}
              >
                <img src={Close} alt="close this form" />
              </div>
            </div>
            {!user.username ? (
              <div className="mb-8 p-4 bg-[#ff8614] bg-opacity-10 rounded-lg border border-[#ff8614] border-opacity-55 mx-6 flex justify-between items-center">
                <p className="text-orange-700">
                  Connectez-vous pour ajouter un commentaire.
                </p>
                <button
                  className="flex items-center px-6 py-3 bg-[#646ad8] hover:bg-[#ff8614] text-white font-medium rounded-lg transition-colors duration-300"
                  onClick={() => navigate("/connexion")}
                >
                  Se connecter
                </button>
              </div>
            ) : (
              <>
                <div className="px-4 relative pb-2">
                  <button
                    title="Ajouter un emoji"
                    className="p-1 rounded-full bg-[#646ad8]/70 hover:bg-purple-100 transition duration-200 hover:scale-110"
                    onClick={() => setShowPicked(!showPicked)}
                  >
                    {showPicked ? (
                      <Emoji unified="1f609" size="22" />
                    ) : (
                      <Emoji unified="1f606" size="22" />
                    )}
                  </button>
                </div>

                {showPicked && (
                  <div className="absolute" ref={pickerRef}>
                    <EmojiPicker
                      theme="auto"
                      emojiStyle="google"
                      previewConfig={{
                        showPreview: false,
                      }}
                      width={400}
                      height={390}
                      onEmojiClick={(emojiData) =>
                        setNewComment(
                          (prevMessage) => prevMessage + emojiData.emoji
                        )
                      }
                    />
                  </div>
                )}
                <form onSubmit={handleSubmit} className="mb-8">
                  <div className="px-3 pb-3 ">
                    <textarea
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Donnez votre avis sur le produit..."
                      maxLength="220"
                      className="w-full p-3 border border-gray-300 focus-within:outline-2 focus-within:outline-indigo-600 rounded resize-none"
                      rows="3"
                    />
                  </div>

                  <div className=" px-4">
                    <button
                      type="submit"
                      className="bg-[#646ad8] hover:bg-[#ff8614] text-white font-medium py-2 px-6 rounded-lg"
                    >
                      Publier
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
