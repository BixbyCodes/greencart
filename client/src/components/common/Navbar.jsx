import Home from "../../pages/Home"
function Navbar() {
    return (
        <nav className="flex justify-between items-center p-4 bg-green-800 text-white">
            <h1>GreenCart 🌿</h1>
            <div className="flex gap-4">
                <a href="/login">Login</a>
                <a href="/register">Register</a>
            </div>
        </nav>
    )
}

export default Navbar