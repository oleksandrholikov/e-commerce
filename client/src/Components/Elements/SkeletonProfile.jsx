export default function SkeletonProfile() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <div className="flex-1 flex p-12 gap-3">
        <div className="flex flex-col gap-6 max-w-96 flex items-center justify-center">
          <div className="w-[320px] h-[292px] flex items-center justify-center rounded-3xl bg-gray-300 animate-pulse">
            <i className="fas fa-user text-5xl text-gray-400"></i>
          </div>

          <div className="flex-1 flex-col gap-2 bg-white rounded-md p-4">
            <div className="flex flex-col text-[#000] items-center justify-between gap-2">
              <div className="flex flex-col items-center gap-2 justify-self-start w-full">
                <div className="flex items-center gap-2 justify-self-start w-full">
                  <div className="w-[40px] h-[40px] bg-gray-300 rounded-full animate-pulse"></div>
                  <div className="h-6 bg-gray-300 rounded w-48 animate-pulse"></div>
                </div>

                <ul className=" flex items-center flex-col gap-2 justify-center w-full overflow-auto mt-4">
                  <li className="flex gap-2 justify-start items-center bg-gray-200 rounded-xl p-2 w-full h-12 animate-pulse"></li>
                  <li className="flex gap-2 justify-start items-center bg-gray-200 rounded-xl p-2 w-full h-12 animate-pulse"></li>
                  <li className="flex gap-2 justify-start items-center bg-gray-200 rounded-xl p-2 w-full h-12 animate-pulse"></li>
                  <li className="flex gap-2 justify-start items-center bg-gray-200 rounded-xl p-2 w-full h-12 animate-pulse"></li>
                  <li className="flex gap-2 justify-start items-center bg-gray-200 rounded-xl p-2 w-full h-12 animate-pulse"></li>
                </ul>
              </div>

              <div className="w-[320px] h-[40px] bg-gray-300 rounded-[20px] mt-4 animate-pulse"></div>
            </div>
          </div>
        </div>

        <div className="flex flex-col bg-white p-4 gap-4 w-full rounded-md">
          <div className="flex border-b border-gray-300">
            <div className="px-4 py-2 border-[2px] rounded-t-[15px] font-bold bg-gray-300 w-24 h-10 animate-pulse"></div>
            <div className="px-4 py-2 border-[2px] rounded-t-[15px] font-bold bg-gray-300 w-24 h-10 animate-pulse ml-2"></div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex-1 h-12 relative">
              <div className="w-full bg-gray-200 rounded-3xl h-full animate-pulse"></div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center h-64 bg-gray-100 rounded-lg animate-pulse">
            <i className="fas fa-star text-4xl text-gray-400 mb-2"></i>
            <div className="h-4 bg-gray-300 rounded w-48 mt-2"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
