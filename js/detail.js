let count =
localStorage.getItem("cartCount") || 0;

document.getElementById(
"cartCount"
).innerText = count;

function addToCart()
{
    count++;

    localStorage.setItem(
    "cartCount",
    count
    );

    document.getElementById(
    "cartCount"
    ).innerText = count;
}

function buyNow()
{
    window.location.href =
    "order-success.html";
}