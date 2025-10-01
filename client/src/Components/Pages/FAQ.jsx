import { useState } from "react";
import Question from "@elements/Question.jsx";

import FAQ1 from "@assets/Images/faq1.png";
import FAQ2 from "@assets/Images/faq2.jpg";
import FAQ3 from "@assets/Images/faq3.jpg";
import FAQ4 from "@assets/Images/faq4.jpg";
import FAQ5 from "@assets/Images/faq5.jpg";

export default function FAQ() {
  const [image, setImage] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);

  const queAns = [
    {
      question: "Comment se connecter sur son compte ?",
      answer:
        "Vous allez trouver ci-dessous un petit guide sur comment se connecter sur son compte après la création de celui-ci. ",
      image: FAQ1,
    },

    {
      question: "Est-ce qu'on est obligé de se connecter pour faire un achat ?",
      answer:
        "La réponse va être simple, oui et non. Ce n'est pas obligé de se connecter, vous pouvez tout à fait commander ce dont vous avez besoin en un clic. C'est plus recommandé pour avoir votre historique des achats et pouvoir utiliser pleinement le site.",
    },
    {
      question: "Peut-on télécharger nos commandes",
      answer:
        "Oui, vous pouvez le faire sous forme d'Excel depuis votre page profil.",
    },

    {
      question: "Erreur dans l'article acheté ?",
      answer:
        "Pas de panic merci de contacter le service client : support@kanov.com. Nous allons nous faire un plaisir de trouver une solution ensemble",
    },
    {
      question: "Pas de stock du produit que je veux, qu'est ce que je fais ?",
      answer:
        "Créer vous un compte et cliquez sur le bouton notifier sur le restock. Grâce à ça, vous allez pouvoir rester à l'affût sur les arrivages",
    },
  ];

  return (
    <>
      <div className="px-8">
        <div className="flex relative py-3 group flex-col ">
          <header>
            <h1 className="text-4xl hammersmith-one py-6 text-[#ff8614]">
              FAQ
            </h1>
          </header>
          <section className="py-5 rounded-xl text-lg">
            <div className="grid grid-cols-1 gap-4 text-black">
              {queAns.map((que, index) => (
                <Question
                  key={que.question}
                  faqObject={que}
                  isOpen={openIndex === index}
                  onToggle={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                />
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
