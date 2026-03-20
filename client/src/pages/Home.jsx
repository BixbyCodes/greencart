import { Link } from "react-router-dom"
function Home() {
  return (
    <div>
      {/* Hero Section */}
      <div className="bg-green-50 flex flex-col items-center justify-center py-20 px-8 text-center">
        <h1 className="text-5xl font-bold text-green-800 mb-4">
          Shop Guilt-Free. Save the Planet. 🌿
        </h1>
        <p className="text-xl text-green-600 mb-8">
          Every purchase plants a tree and cuts plastic.
        </p>
       <Link to="/products">
    <button className="bg-green-700 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-green-800">
        Start Shopping
    </button>
</Link>
      </div>
      <div className="flex justify-center gap-8 py-16 bg-white">
    <div className="bg-white p-8 rounded-xl shadow text-center">
    <p className="text-4xl font-bold text-green-700">1,234</p>
    <p className="text-gray-600 mt-2">🌳 Trees Planted</p>
</div>
<div className="bg-white p-8 rounded-xl shadow text-center">
    <p className="text-4xl font-bold text-green-700">234</p>
    <p className="text-gray-600 mt-2">🌳 Carbon EMISSION SAVED</p>
</div>
<div className="bg-white p-8 rounded-xl shadow text-center">
    <p className="text-4xl font-bold text-green-700">34</p>
    <p className="text-gray-600 mt-2">🌳 PLASTIC SAVED</p>
</div>
</div>
    </div>
  )
}

export default Home