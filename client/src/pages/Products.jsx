import { useState, useEffect } from "react"
import axiosInstance from "../api/axiosInstance.js"
import { useNavigate } from "react-router-dom"

function Products() {
  const [products, setProducts] = useState([])
  const navigate = useNavigate() 
  useEffect(() => {
    async function fetchProducts() {
        const response = await axiosInstance.get("/api/products")
        setProducts(response.data)
    }
    fetchProducts()
}, [])

 return (
    
    <div className="p-8">
        <h1 className="text-3xl font-bold text-green-800 mb-8">Eco Products</h1>
        <div className="grid grid-cols-3 gap-6">
            {products.map(product => (
                <div key={product._id} className="bg-white p-4 rounded-xl shadow" onClick={() => navigate(`/products/${product._id}`)}
 >
                    
                    <h2 className="text-lg font-bold text-green-700">{product.name}</h2>
                    <p className="text-gray-600">{product.description}</p>
                    <p className="text-green-800 font-bold mt-2">₹{product.price}</p>
                </div>
            ))}
        </div>
    </div>
)
}

export default Products