export default function Question({
  faqObject: { question, answer, image },
  isOpen,
  onToggle,
}) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onToggle();
    }
  };

  return (
    <div>
      <div
        className="flex items-center justify-between gap-3 cursor-pointer hover:text-[#ff8614] hover:bg-gray-50 p-3 rounded-lg"
        onClick={onToggle}
        onKeyDown={handleKeyDown}
      >
        <h4 className="text-lg font-semibold">{question}</h4>

        <button
          onClick={onToggle}
          onKeyDown={handleKeyDown}
          className={`flex items-center justify-center w-10 h-10 text-white font-medium rounded-full transition-all duration-300 shadow-lg hover:shadow-xl ${
            isOpen
              ? "bg-[#979dd8] hover:bg-[#696fad]"
              : "bg-[#ff8614] hover:bg-[#ff8614]"
          }`}
        >
          {isOpen ? (
            <i className="fa-solid fa-circle-minus"></i>
          ) : (
            <i className="fa-solid fa-circle-plus"></i>
          )}
        </button>
      </div>

      {isOpen && (
        <div className="flex flex-col py-3">
          <p>{answer}</p>
          {image && <img src={image} alt={question} className="mt-3 w-100" />}
        </div>
      )}
    </div>
  );
}
