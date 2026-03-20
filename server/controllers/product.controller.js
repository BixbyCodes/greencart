import Product from "../models/Product.model.js"
export const getAllProducts = async (req, res) => {
    const products = await Product.find()
    res.json(products)

}

export const getProductById = async (req, res) => {
    const id = req.params.id
    const product = await Product.findById(id)
     if(!product){
    return res.json({ message: "Product not found" })
}else{
     res.json(product)
}
   
   
}
export const createProduct = async (req, res) => {
    const id = req.user.id
    const {name, description, price, category, images, stock, ecoScore, certifications, treesPlanted, carbonSaved}=req.body
   await Product.create({ 
    name, description, price, category, 
    images, stock, ecoScore, certifications, 
    treesPlanted, carbonSaved, seller: id 
})
    res.json({ message: "Product created" })
}
export const updateProduct = async (req, res) => {
    const id  = req.params.id
    const newdata = req.body
    await Product.findByIdAndUpdate(id, newdata, { new: true })
    res.json({ message: "Product updated" })
}


export const deleteProduct = async (req, res) => {
    const id  = req.params.id
   await Product.findByIdAndDelete(id)
   res.json({ message: "Product deleted" })
}