import { useState } from "react"
import axiosInstance from "../api/axiosInstance.js"
import useAuthStore from "../store/useAuthStore.js"
import { useNavigate } from "react-router-dom"

function Register() {

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("buyer")
  const navigate = useNavigate() 
    async function handleSubmit(){
const response = await axiosInstance.post("/api/auth/register", { name, email, password, role })
navigate("/")
console.log(response.data)
  }
  return (
    <div>
       <input 
        type="email" 
        value={email} 
        onChange={(e) => setEmail(e.target.value)} 
        placeholder="Email"
      />
      <br></br>
      <input 
        type="password" 
        value={password} 
        onChange={(e) => setPassword(e.target.value)} 
        placeholder="Password"
      />
       <br></br>
           <input 
        type="name" 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
        placeholder="name"
      />
       <br></br>
           <select value={role} onChange={(e) => setRole(e.target.value)}>
    <option value="buyer">Buyer</option>
    <option value="seller">Seller</option>
</select>
       <br></br>
        <br></br>
     <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default Register