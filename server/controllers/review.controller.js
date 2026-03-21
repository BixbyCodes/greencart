import Review from "../models/Review.model.js"
import Product from "../models/Product.model.js"

export const addReview = async (req, res) => {
    const { rating, comment, photos, orderId } = req.body
    const buyerId = req.user.id
    const { productId } = req.params

    const review = await Review.create({
        product: productId,
        buyer: buyerId,
        order: orderId,
        rating,
        comment,
        photos
    })

    // update product average rating
    const reviews = await Review.find({ product: productId })
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    await Product.findByIdAndUpdate(productId, { avgRating, totalReviews: reviews.length })

    res.json({ message: "Review added", review })
}

export const getProductReviews = async (req, res) => {
    const reviews = await Review.find({ product: req.params.productId })
    res.json(reviews)
}