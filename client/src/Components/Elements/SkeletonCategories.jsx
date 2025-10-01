export default function SkeletonPage() {
  return (
    <>
      <div className="container mx-auto px-1 py-6">
        <div className="flex flex-wrap gap-4 mb-8">
          {[...Array(12)].map((_, index) => (
            <div
              key={index}
              className="w-24 h-10 bg-gray-200 rounded-lg animate-pulse"
            ></div>
          ))}
        </div>
        <div className="h-6 w-1/4 bg-gray-200 rounded animate-pulse mb-8"></div>
        {[...Array(3)].map((_, catIndex) => (
          <section key={catIndex} className="mb-12">
            <div className="h-8 w-1/4 bg-gray-200 rounded animate-pulse mb-4"></div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {[...Array(6)].map((_, prodIndex) => (
                <div key={prodIndex} className="cursor-pointer">
                  <div className="bg-white gap-2 py-2 rounded-md duration-200 shadow-md">
                    <div className="w-full h-48 bg-gray-200 animate-pulse"></div>

                    <div className="p-4">
                      <div className="h-4 w-3/4 bg-gray-200 rounded animate-pulse mb-2"></div>
                      <div className="h-4 w-1/3 bg-gray-200 rounded animate-pulse"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
