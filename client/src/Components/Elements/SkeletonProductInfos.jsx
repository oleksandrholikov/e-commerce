export default function SkeletonProductInfos() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-6 py-8 sm:px-6 md:py-8">
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl overflow-hidden">
          <div className="p-7 md:p-8 lg:p-12 flex gap-8 flex-col lg:flex-row gap-6 md:gap-8">
            <div className="w-full lg:w-1/3 flex flex-col items-center mb-6 md:mb-8">
              <div className="w-64 h-96 mb-6 rounded-sm overflow-hidden bg-gray-200 animate-pulse"></div>
              <div className="flex flex-col space-y-3 w-full max-w-xs">
                <div className="h-12 bg-gray-200 rounded-lg animate-pulse"></div>
              </div>
            </div>
            <div className="w-full lg:w-2/3">
              <div className="mb-4 md:mb-6">
                <div className="h-8 w-3/4 bg-gray-200 rounded mb-4 animate-pulse"></div>

                <div className="flex flex-col md:flex-row md:items-center items-center md:flex-wrap gap-2 md:gap-0 mb-4 md:mb-6">
                  <div className="flex items-center mr-0 md:mr-6">
                    <div className="w-20 h-6 bg-gray-200 rounded animate-pulse"></div>
                  </div>
                  <div className="flex items-center md:mr-6">
                    <div className="w-24 h-6 bg-gray-200 rounded animate-pulse"></div>
                  </div>
                  <div className="w-24 h-8 bg-gray-200 rounded animate-pulse"></div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 mb-8">
                <div className="w-30 h-12 bg-gray-200 rounded-lg animate-pulse"></div>
                <div className="w-30 h-12 bg-gray-200 rounded-lg animate-pulse"></div>
                <div className="w-40 h-12 bg-gray-200 rounded-lg animate-pulse"></div>
                <div className="w-30 h-12 bg-gray-200 rounded-lg animate-pulse"></div>
              </div>
              <div className="bg-white rounded-lg p-4 md:p-6">
                <div className="h-6 w-1/3 bg-gray-200 rounded mb-4 animate-pulse"></div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                  <div className="flex">
                    <div className="w-32 h-5 bg-gray-200 rounded animate-pulse"></div>
                    <div className="ml-2 w-40 h-5 bg-gray-200 rounded animate-pulse"></div>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="h-6 w-1/4 bg-gray-200 rounded mb-4 animate-pulse"></div>
                  <div className="space-y-2">
                    <div className="h-4 w-full bg-gray-200 rounded animate-pulse"></div>
                    <div className="h-4 w-5/6 bg-gray-200 rounded animate-pulse"></div>
                    <div className="h-4 w-4/6 bg-gray-200 rounded animate-pulse"></div>
                    <div className="h-4 w-3/4 bg-gray-200 rounded animate-pulse"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}