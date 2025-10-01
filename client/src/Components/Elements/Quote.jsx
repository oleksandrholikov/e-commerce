import { useEffect, useState } from "react";
import OP_Bg from "@assets/OP.png";
import OP_T16 from "@assets/OP_T16.png";

export default function Quote() {
  const [copied, setCopied] = useState(false);

  const handleCopyQuote = () => {
    const quoteText = `"Quand croyez-vous qu'un homme meurt ? Quand il se prend une balle en plein cœur ? Non ! Quand il est atteint d'une maladie incurable ? Non ! Quand il a avalé une soupe de champignons vénéneux ? NON ! …Un homme meurt lorsque son souvenir tombe dans l'oubli !" - Dr. Hiluluk`;
    navigator.clipboard.writeText(quoteText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section className="relative w-full h-[900px] md:h-[600px] overflow-hidden">
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center transition-all duration-500 ease-in-out -z-0"
        style={{ backgroundImage: `url(${OP_Bg})` }}
      />

      <div className="absolute inset-0 bg-black/40 z-0" />
      <div className="relative max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 p-9 md:p-6 z-0">
        <div className="flex items-center w-full md:w-2/4">
          <a href="/product_infos/30" className="flex justify-center">
            <img
              src={OP_T16}
              alt="One Piece Tome"
              className="w-2/3 sm:w-3/4 md:w-full max-w-sm md:max-w-md rounded-xl shadow-2xl hover:scale-105 transition-transform duration-300"
            />
          </a>
        </div>

        <div className="flex flex-col justify-center text-white space-y-5">
          <div className="inline-block">
            <span className="inline-flex items-center justify-left px-3 py-1.5 rounded-md bg-white select-none">
              <span className="text-sm uppercase tracking-wide text-[#ff8614] font-semibold">
                Eiichiro Oda
              </span>
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold group">
            <a
              href="/product_infos/30"
              className="hover:text-[#ff8614] transition-colors hammersmith-one"
            >
              One Piece -
              <span className="group-hover:text-[#979dd8]">Perpétuation</span>
            </a>
          </h2>

          <div className="inline-block space-x-2">
            <span className="inline-flex bg-[#999999] items-center px-3 py-1.5 rounded-full border border-[#ff8614] select-none">
              <span className="text-sm uppercase text-white font-semibold">
                Aventure
              </span>
            </span>
            <span className="inline-flex bg-[#999999] items-center px-3 py-1.5 rounded-full border border-[#ff8614] select-none">
              <span className="text-sm uppercase text-white font-semibold">
                fantastique
              </span>
            </span>
          </div>

          <blockquote className="text-base md:text-lg leading-relaxed italic backdrop-blur-[2px]">
            “Quand croyez-vous qu'un homme meurt ? Quand il se prend une balle
            en plein cœur ?
            <span className="text-red-800 text-lg md:text-2xl px-1">Non !</span>
            Quand il est atteint d'une maladie incurable ?
            <span className="text-red-700 text-lg md:text-2xl px-1">Non !</span>
            Quand il a avalé une soupe de champignons vénéneux ?
            <span className="text-red-600 text-lg md:text-2xl px-1">NON</span>
            Un homme meurt lorsque son souvenir tombe dans l'oubli !”
          </blockquote>

          <div className="pt-4 flex items-center gap-3">
            <a
              href="/product_infos/30"
              className="inline-flex items-center justify-center px-5 py-3 font-medium text-white rounded-xl shadow-lg transition-all duration-500 bg-gradient-to-r from-[#ff8614] to-[#646ad8] hover:from-[#ff8614] hover:to-[#ff8614]"
            >
              <i className="fa-brands fa-readme pr-2 text-lg"></i>
              Plus d'infos
            </a>
            <button
              onClick={handleCopyQuote}
              className={`flex items-center justify-center w-10 h-10 text-white font-medium rounded-full transition-all duration-300 shadow-lg hover:shadow-xl ${
                copied ? "bg-[#ff8614]" : "bg-[#979dd8] hover:bg-[#696fad]"
              }`}
              title={copied ? "Copié !" : "Copier"}
            >
              {copied ? (
                <i className="fas fa-check text-lg"></i>
              ) : (
                <i className="fas fa-copy text-lg"></i>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
