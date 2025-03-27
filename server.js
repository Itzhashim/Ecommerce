const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const products = require('./data/products.json');

app.use(bodyParser.urlencoded({extended:true}));
app.use(express.static('public'));  

let cart = [];

app.get('/',(req,res) => {
    let productHtml = '';
    products.forEach((product,index) =>{
        productHtml += `
            <div class = "product">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <p>Price: Rs:${product.price}</p>
                <img src="${product.image}" alt="${product.name}"/>
                <form action = "/add-to-cart" method = "post">
                    <input type = "hidden" name="index" value = ${index} />
                    <button type = "submit">Add to Cart</button>
                </form>
            </div>
            `;
    });

    let cartHtml = '';
    let total = 0;

    cart.forEach((item,index) => {
        cartHtml += `
            <div class = "cart">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <p>Price: Rs:${item.price}</p>
                <a href = '/delete/${index}'>Remove</a>     
            </div>  
        `;
        total += item.price;
    });

    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Ecommerce Website</title>
            <link rel="stylesheet" href = "/style.css">
        </head>
        <body>
            <h1>Welcome to our Website</h1>
            
            <h2>Products</h2>
            <div>
                ${productHtml}
            </div>

            <h2>Your Cart</h2>
            <div>
                ${cartHtml}
            </div>

            <h3>Total: Rs:${total}</h3>
        </body>
        </html> 
     `
    );
});

app.post('/add-to-cart',(req,res) => {
    const index = parseInt(req.body.index);
    if(products[index]){
        cart.push(products[index]);
    }
    res.redirect('/');
});

app.get('/delete/:index', (req,res) =>{
    const index = req.params.index;
    if(cart[index]){
        cart.splice(index,1);
    }
    res.redirect('/');
});

const PORT = 3000;
app.listen(PORT,()=>{
    console.log(`Server runinng on http://localhost:${PORT}`);
});

