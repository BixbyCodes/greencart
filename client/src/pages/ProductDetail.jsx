import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"
import axiosInstance from "../api/axiosInstance.js"

function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)

  useEffect(() => {
   async function fetchProducts() {
    const response = await axiosInstance.get(`/api/products/${id}`)
    setProduct(response.data)
}
fetchProducts()
  }, [])
if(!product) return <div>Loading...</div>

return (
    <div className="p-8">
        <h1 className="text-3xl font-bold text-green-800">{product.name}</h1>
        <p className="text-gray-600 mt-4">{product.description}</p>
        <p className="text-2xl font-bold text-green-700 mt-4">₹{product.price}</p>
        <p className="text-sm text-green-600 mt-2">🌳 Plants {product.treesPlanted} trees</p>
        <p className="text-sm text-green-600">🌍 Saves {product.carbonSaved} kg CO2</p>
        <button className="bg-green-700 text-white px-8 py-3 rounded-full mt-6">
            Add to Cart
        </button>
    </div>
)
}

export default ProductDetail