import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home.jsx"
import Login from "./pages/Login.jsx"
import Products from "./pages/Products.jsx"
import Register from "./pages/Register.jsx"
import Navbar from "./components/common/Navbar.jsx"
import ProductDetail from "./pages/ProductDetail.jsx"
function App() {
  return (
   
    <BrowserRouter>
    <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />}/>
         <Route path="/products" element={<Products />}/>
           <Route path="/products/:id" element={<ProductDetail />}/>
      </Routes>
    </BrowserRouter>
  )
}
export default App