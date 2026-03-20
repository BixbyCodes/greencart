import { useState } from "react"
import axiosInstance from "../api/axiosInstance.js"
import useAuthStore from "../store/useAuthStore.js"
import { useNavigate } from "react-router-dom"
function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()
    const login = useAuthStore((state) => state.login)
async function handleSubmit(){
   const response = await axiosInstance.post("/api/auth/login", { email, password })

  login(response.data.user, response.data.token)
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
     <button onClick={handleSubmit}>Submit</button>
     
    </div>
  )
}

export default Login