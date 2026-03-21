import Order from "../models/Order.model.js"
import User from "../models/User.model.js"

export const placeOrder = async (req, res) => {
    const { items, deliveryAddress, paymentMethod } = req.body
    const buyerId = req.user.id

    // calculate total price
    const totalPrice = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)

    // create order
    const order = await Order.create({
        buyer: buyerId,
        items,
        totalPrice,
        deliveryAddress,
        paymentMethod,
        isPaid: true
    })

    // increment user's impact
    await User.findByIdAndUpdate(buyerId, {
        $inc: {
            treesPlanted: items.length,
            carbonSaved: items.length * 0.5
        }
    })

    res.json({ message: "Order placed", order })
}


export const getUserOrders = async (req, res) => {
    const buyerId = req.user.id
    const orders = await Order.find({ buyer: buyerId })
    res.json(orders)
}

export const getOrderById = async (req, res) => {
    const order = await Order.findById(req.params.id)
    if(!order) return res.json({ message: "Order not found" })
    res.json(order)
}

export const updateOrderStatus = async (req, res) => {
    const { status } = req.body
    const order = await Order.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true }
    )
    res.json({ message: "Status updated", order })
}