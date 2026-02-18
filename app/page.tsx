export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-96 overflow-hidden rounded-2xl border-4 border-red-500 bg-white shadow-2xl">
        <img
          src="https://static.vecteezy.com/system/resources/previews/001/882/528/non_2x/beautiful-landscape-pine-forest-with-mesmerizing-mountain-views-free-vector.jpg"
          alt="Beautiful landscape"
          className="h-48 w-full object-cover"
        />
        <div className="p-6">
          <h2 className="mb-3 text-2xl font-bold text-gray-900">Red Heaven</h2>
          <p className="mb-4 text-gray-600">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatibus quia, nulla! 
            Maiores et perferendis eaque, exercitationem praesentium nihil.
          </p>
          <div className="flex gap-2">
            <span className="rounded-full bg-red-500 px-4 py-1 text-sm text-white">
              #tailwind
            </span>
            <span className="rounded-full bg-red-500 px-4 py-1 text-sm text-white">
              #frontendeverything
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
