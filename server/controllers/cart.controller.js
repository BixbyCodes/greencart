import Cart from "../models/Cart.model.js"
export const getCart = async (req, res) => {
    const id = req.user.id;
    const cart = await Cart.findOne({user: id})
    res.json(cart)

}


   export const addToCart = async (req, res) => {
    const { productId, quantity } = req.body
    const id = req.user.id
    let cart = await Cart.findOne({ user: id })
if(!cart){
    cart = await Cart.create({ user: id, items: [] })
}
cart.items.push({ product: productId, quantity })
await cart.save()
res.json({ message: "Added to cart" })
}

   
   

export const removeFromCart = async (req, res) => {
const productId = req.params.productId
    const id = req.user.id
     let cart = await Cart.findOne({ user: id })

cart.items.pull({ product: productId })
await cart.save()
 res.json(cart)
}
