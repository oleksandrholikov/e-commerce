export default function SkeletonCart() {
  return (
    <>
      <div className="flex mx-auto w-[80%] gap-10">
        <div className="w-[75%] rounded-md">
          {[...Array(3)].map((_, index) => (
            <div
              key={index}
              className="grid grid-cols-12 border-b border-[#979DD8] items-center m-[10px] animate-pulse"
            >
              <div className="col-span-2 bg-gray-200 h-32 m-5 rounded"></div>
              <div className="col-span-4 bg-gray-200 h-6 rounded"></div>
              <div className="bg-gray-200 h-6 w-6 rounded-full mx-auto"></div>
              <div className="bg-gray-200 h-6 w-6 rounded mx-auto"></div>
              <div className="bg-gray-200 h-6 w-6 rounded-full mx-auto"></div>
              <div className="bg-gray-200 h-6 w-16 rounded mx-auto"></div>
              <div className="bg-gray-200 h-6 w-6 rounded mx-auto"></div>
            </div>
          ))}
        </div>

        <div className="relative rounded-md shadow-md shadow-black/30 bg-[#f1ecff] lg:w-[35%] md:max-lg:w-[50%] animate-pulse">
          <p className="hammersmith-one text-[1.2em] p-3">
            <span className="block h-4 w-28 bg-gray-300 rounded"></span>
            <span className="float-right block h-4 w-16 bg-gray-300 rounded"></span>
          </p>
          <div className="w-full p-3 space-y-2">
            <h3 className="hammersmith-one text-[1.2em] pb-1 flex items-center gap-2">
              <span className="h-5 w-5 bg-gray-300 rounded"></span>
              <span className="block h-4 w-32 bg-gray-300 rounded"></span>
            </h3>
            <p className="h-4 w-48 bg-gray-300 rounded"></p>
            <p className="h-4 w-32 bg-gray-300 rounded"></p>
          </div>

          <div className="w-full p-3 space-y-2">
            <h3 className="hammersmith-one text-[1.2em] pb-1 flex items-center gap-2">
              <span className="h-5 w-5 bg-gray-300 rounded"></span>
              <span className="block h-4 w-40 bg-gray-300 rounded"></span>
            </h3>

            <ul className="space-y-2">
              <li className="h-4 w-32 bg-gray-300 rounded"></li>
              <li className="h-4 w-48 bg-gray-300 rounded"></li>
              <li className="h-4 w-28 bg-gray-300 rounded"></li>
              <li className="h-4 w-56 bg-gray-300 rounded"></li>
              <li className="h-4 w-40 bg-gray-300 rounded"></li>
            </ul>
          </div>
          <div className="p-3">
            <h4 className="h-4 w-32 bg-gray-300 rounded mb-2"></h4>
            <div className="flex gap-2">
              <span className="h-8 w-20 bg-gray-300 rounded"></span>
              <span className="h-8 w-20 bg-gray-300 rounded"></span>
            </div>

            <ul className="mt-4 space-y-3">
              <li className="h-14 w-full bg-gray-300 rounded-2xl"></li>
              <li className="h-14 w-full bg-gray-300 rounded-2xl"></li>
            </ul>
          </div>
          <p className="hammersmith-one text-[1.4em] p-3">
            <span className="block h-4 w-24 bg-gray-300 rounded"></span>
            <span className="float-right block h-4 w-16 bg-gray-300 rounded"></span>
          </p>
          <div className="p-3">
            <span className="block h-10 w-full bg-gray-300 rounded-lg"></span>
          </div>
        </div>
      </div>
    </>
  );
}
