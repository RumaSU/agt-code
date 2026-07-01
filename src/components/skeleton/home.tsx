export default function Skeleton_Home() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] animate-pulse">
      <div className="max-w-6xl mx-auto px-4 py-8 md:py-16 space-y-16 md:space-y-24">
        <div className="relative overflow-hidden rounded-3xl bg-gray-200 p-6 md:p-10 lg:p-14 h-[500px]" />
        
        <div className="space-y-8">
          <div className="h-8 bg-gray-200 rounded-lg w-1/3 mx-auto" />
          <div className="h-4 bg-gray-200 rounded-lg w-1/2 mx-auto" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-20 bg-gray-200 rounded-2xl" />
              ))}
            </div>
            <div className="lg:col-span-8 h-80 bg-gray-200 rounded-3xl" />
          </div>
        </div>

        <div className="space-y-8">
          <div className="h-8 bg-gray-200 rounded-lg w-1/3 mx-auto" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-48 bg-gray-200 rounded-2xl" />
            ))}
          </div>
          <div className="h-24 bg-gray-200 rounded-2xl" />
        </div>
      </div>
    </div>
  );
}