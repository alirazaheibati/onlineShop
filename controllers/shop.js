const Product = require("../models/product");

exports.getIndex = (req, res) => {
    Product.find().then((products)=>{
        res.render("shop/index",{
            pageTitle: "Shop",
            path: "/",
            products: products,
        });
    }).catch(err=>{
        console.log(err);
    })
}

exports.getProduct = (req, res) => {
    const prodId = req.params.productId;
    Product.findById(prodId).then((product)=>{
        res.render("shop/product-details",{
            pageTitle: product.title,
            path: "/products",
            product: product,
        })
    }).catch(err=>{
        console.log(err);
    })
}