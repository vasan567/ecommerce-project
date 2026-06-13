let products = [

{
id:1,
name:"Laptop",
price:50000,
rating:4.8,
image:"images/laptop.avif"
},

{
id:2,
name:"Phone",
price:30000,
rating:4.2,
image:"images/phones.webp"
},

{
id:3,
name:"Headphone",
price:5000,
rating:3.5,
image:"images/headset.jpg"
}

];

displayProducts(products);

function displayProducts(data)
{
    let container =
    document.getElementById("products");

    container.innerHTML = "";

    data.forEach(product => {

        container.innerHTML += `

        <div class="card"
        onclick="viewProduct(${product.id})">

            <img src="${product.image}">

            <h3>${product.name}</h3>
<p>₹${product.price}</p>
<p>⭐ ${product.rating}</p>

        </div>

        `;

    });
}

function viewProduct(id)
{
    window.location.href =
    "product-detail.html";
}



document
.getElementById("sort")
.addEventListener("change", function(){

let value = this.value;

let sorted = [...products];

if(value === "low")
{
    sorted.sort(
    (a,b)=>a.price-b.price
    );
}

if(value === "high")
{
    sorted.sort(
    (a,b)=>b.price-a.price
    );
}

displayProducts(sorted);

});

/*-------dene wtith ating filter-------*/
document
.getElementById("ratingFilter")
.addEventListener("change", function(){

let rating = this.value;

if(rating === "")
{
    displayProducts(products);
    return;
}

let filteredProducts =
products.filter(product =>
product.rating >= rating
);

displayProducts(filteredProducts);

});

let checkboxes =
document.querySelectorAll(".productFilter");

checkboxes.forEach(box => {

box.addEventListener(
"change",
applyProductFilter
);

});

function applyProductFilter()
{

let selectedProducts =

Array.from(
document.querySelectorAll(
".productFilter:checked"
)
)

.map(box => box.value);

if(selectedProducts.length === 0)
{
displayProducts(products);
return;
}

let filteredProducts =

products.filter(product =>

selectedProducts.includes(
product.name
)

);

displayProducts(filteredProducts);

}