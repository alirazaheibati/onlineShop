const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");

const app = express();

/* ------------ MUST: set view engine BEFORE anything else ------------ */
app.set("view engine", "ejs");                          // ← دقیقا همین کلید و فاصله
app.set("views", path.join(__dirname, "views"));        // ← پوشه‌ات باید "views" باشد


/* ------------------------ Middlewares ------------------------ */
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

/* -------------------------- Routes --------------------------- */
const adminRoutes = require("./routes/admin");
const shopRoutes  = require("./routes/shop");

app.use("/admin", adminRoutes);
app.use(shopRoutes);

/* -------------------------- Server --------------------------- */
mongoose.connect('mongodb://localhost/Shop')
    .then(result => {
        app.listen(4000, () => {
            console.log("Server running on port 4000");
        })
    }) .catch(error => {
        console.log(error);
})
