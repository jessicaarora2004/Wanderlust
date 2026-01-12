const express = require("express");
const app = express();
const mongoose = require ("mongoose");
const listings = require("./models/listings.js");
const path=require("path");// core module of nodejs to work with file and directory paths
const methodOverride= require("method-override");// this allows us to use HTTP verbs such as PUT or DELETE in places where the client doesn't support it.
const ejsMate = require("ejs-mate");// this is used to set up ejs-mate as the template engine for our Express app
const wrapAsync = require("./utils/warpAsync.js");
const ExpressError = require("./utils/ExpressError.js");

const mongourl ="mongodb://127.0.0.1:27017/wanderlust";

main().then(()=>{
    console.log("Connected to MongoDB");
}).catch((err)=>{
    console.error("Error connecting to MongoDB", err);
});

async function main(){
    await mongoose.connect(mongourl);
}

app.engine("ejs", ejsMate);// this sets ejsMate as the template engine for ejs files
app.set("view engine","ejs");// view engine is a feature of express which lets you write templates like ejs , hbs, pug that can generate dynamic html
app.set("views",path.join(__dirname,"/views"));// this says:“find my .ejs templates inside the views folder of this project.”
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname,"/public")));

//root route
app.get("/",( req,res)=>{
    res.send("hi i am root");
});

//index route
app.get("/listings", wrapAsync( async (req, res) => {
    const allListings = await listings.find({});
    res.render("listings/index", { allListings });
}));

//new route
// note that this has to be written before show route or else it will be considered as a new id
app.get("/listings/new", wrapAsync( async (req, res) => {
    res.render("listings/new");
}));
//show route
app.get("/listings/:id", wrapAsync( async(req, res) =>{
    let {id}= req.params;// everything in the url after the : is req.params
    const listing = await listings.findById(id);
    res.render("listings/show", {listing});
    console.log("ID:", id);
    console.log("Listing found:", listing);
}));

//create route
app.post("/listings", wrapAsync(async (req, res) => {
    let newlisting= new listings(req.body.listing);
    await newlisting.save();
    res.redirect("/listings");

}));

//Edit route
app.get("/listings/:id/edit", wrapAsync(async (req, res) => {
     let {id}= req.params;// everything in the url after the : is req.params
    const listing = await listings.findById(id);
    res.render("listings/edit", { listing });
}));

//Update route
app.put("/listings/:id", wrapAsync(async (req, res) => {
    let {id}= req.params;// everything in the url after the : is req.params
    await listings.findByIdAndUpdate(id, { ...req.body.listing });//...operator is imp since spreads all key-value pairs inside req.body.listing into a new object.
    res.redirect("/listings");
}));

//Delete route
app.delete("/listings/:id",wrapAsync(async (req, res) => {
    let {id}= req.params;// everything in the url after the : is req.params
    await listings.findByIdAndDelete(id);
    res.redirect("/listings");
}));






// app.get("/testlisting", async (req, res) => {
//     let samplelisting = new listings({
//         title: "my new villa",
//         description: "by the beach",
//         price: 190,
//         location: "Bali",
//         country: "Indonesia"
//     });




//     await samplelisting.save();
//     console.log("sample listing created");
//     res.send("Listing created");    
// });








// 404 handler- this has to be the last route
// the * means any route that has not been matched yet
// so if none of the above routes match, this one will run
app.use((req, res, next) => {
    next(new ExpressError("Page Not Found", 404));
});
// generic error handler- this has to be the last piece of middleware
// express knows this is an error handler because it has 4 parameters
app.use(( err, req, res, next) => {
    let { statusCode = 500, message=" Something went wrong"} = err;
    res.render("error.ejs",{err});
});

app.listen(8080, () => {
    console.log("server is listening on port 8080 ");


});