const Product = require("../models/product");

exports.getProducts



exports.getAddProducts =  (req, res) => {
    res.render("admin/add-product",{
        pageTitle: "Add Product",
        path: "/admin/add-product",
    });
}

exports.postAddProduct = (req, res) => {
    const title = req.body.title;
    const description = req.body.description;
    const price = req.body.price;
    const imgUrl = req.body.imgUrl


    const newProduct = new Product({
        title,
        description,
        price,
        imgUrl,
    });
    newProduct.save()
        .then((product) => {
            console.log(product);
            res.redirect("/");
        })
}