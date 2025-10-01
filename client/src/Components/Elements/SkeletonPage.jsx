export default function SkeletonPage() {
  return (
    <>
      <div className="flex flex-col w-full">
        <div className="h-6 w-1/4 bg-[#979dd8] rounded animate-pulse mx-10 mt-4"></div>
        <div className="h-10 w-1/6 bg-[#979dd8] rounded animate-pulse mx-10 mt-4"></div>

        <div className="grid grid-cols-1 lg:grid-cols-5 md:grid-cols-3 gap-5 p-10 grow">
          {[...Array(12)].map((_, index) => (
            <div key={index} className="cursor-pointer group">
              <div className="flex bg-[#979DD8] py-3 group flex-col justify-center items-center gap-2 rounded-md">
                <div className="w-56 h-60 mb-6 rounded-sm overflow-hidden bg-gray-200 animate-pulse"></div>
                <div className="flex flex-col justify-center items-center w-full px-4">
                  <div className="h-6 w-3/4 bg-gray-300 rounded animate-pulse mb-2"></div>
                  <div className="flex justify-between items-center gap-7">
                    <div className="h-5 w-16 bg-gray-300 rounded animate-pulse"></div>
                    <div className="h-6 w-20 bg-gray-300 rounded animate-pulse"></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
