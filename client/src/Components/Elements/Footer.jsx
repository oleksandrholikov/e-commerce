import RegisterForm from "@pages/RegisterForm";

const Footer = () => {
  if (window.location.href === "http://localhost:5173/inscription") return null;
  if (window.location.href === "http://localhost:5173/connexion") return null;

  return (
    <footer className="bg-[#d6d8ff] text-black mt-16 py-10 border-t border-white ">
      <div className="max-w-7xl mx-auto p-7 md:pl-9 grid grid-cols-1 md:grid-cols-2">
        <div>
          <h2 className="text-3xl text-[#646ad8] mb-10 hammersmith-one">
            La newsletter
          </h2>
          <p className="text-m mt-2 text-black mr-14">
            Inscrivez-vous pour bénéficier de nos dernières nouveautés et
            promotions !
          </p>
          <div className="py-5">
            <form
              // onSubmit="/"
              className="flex flex-col sm:flex-row gap-3 w-full max-w-md"
            >
              <input
                type="email"
                name="email"
                placeholder="Votre adresse email"
                className="flex-grow px-4 py-3 text-gray-800 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#979dd8] focus:border-transparent transition-all duration-200"
                required
                aria-label="Email address"
              />

              <button
                type="submit"
                className="px-6 py-3 bg-[#979dd8] text-white font-medium rounded-xl hover:bg-[#ff8614] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#ff8614] whitespace-nowrap"
              >
                S'inscrire
              </button>
            </form>
          </div>
          <div>
            <h3 className="text-2xl text-[#646ad8] mb-4 hammersmith-one">
              Suivez-nous
            </h3>
            <div className="flex space-x-3 text-4xl">
              <a href="#" className="hover:text-white text-[#FF8614]">
                <i className="fa-brands fa-square-facebook"></i>
              </a>
              <a href="#" className="hover:text-white text-[#FF8614]">
                <i className="fa-brands fa-square-tumblr"></i>
              </a>
              <a href="#" className="hover:text-white text-[#FF8614]">
                <i className="fa-brands fa-square-instagram"></i>
              </a>
              <a href="#" className="hover:text-white text-[#FF8614]">
                <i className="fa-brands fa-square-youtube"></i>
              </a>{" "}
              <a href="#" className="hover:text-white text-[#FF8614]">
                <i className="fa-brands fa-square-x-twitter"></i>
              </a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-8 md:px-4 grid grid-cols-2 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <h2 className="text-2xl text-[#646ad8] mb-6 font-bold hammersmith-one">
              KANOV
            </h2>
            <p className="text-base text-black">
              Votre boutique manga & livres à petit prix.
              <br />
              Livraison rapide, passion garantie.
            </p>
          </div>

          <div>
            <h3 className="text-2xl text-[#646ad8] mb-6 hammersmith-one">
              Navigation
            </h3>
            <ul className="mt-2 space-y-1 text-sl text-black">
              <li>
                <a href="/" className="hover:underline">
                  Accueil
                </a>
              </li>
              <li>
                <a href="/boutique" className="hover:underline">
                  Boutique
                </a>
              </li>
              <li>
                <a href="/panier" className="hover:underline">
                  Panier
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:underline">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl text-[#646ad8] mb-6 hammersmith-one">
              Infos
            </h3>
            <ul className="mt-2 space-y-1 text-sl text-black">
              <li>
                <a href="/a-propos" className="hover:underline">
                  À propos
                </a>
              </li>
              <li>
                <a href="/conditions" className="hover:underline">
                  CGV
                </a>
              </li>
              <li>
                <a href="/livraison" className="hover:underline">
                  Livraison
                </a>
              </li>
              <li>
                <a href="/faq" className="hover:underline">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="text-center text-xs text-gray-500 mt-10">
        © {new Date().getFullYear()} KANOV. Tous droits réservés.
      </div>
    </footer>
  );
};

export default Footer;
