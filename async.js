
// async function Displaydata(params) {
//     constresponse = fetch()
    
// }

// const timer = document.querySelector(".timer");
// const stoptimer = document.querySelector('.stop');
// const reset = document.querySelector('.reset');
// let a = 0;

// setTimeout(() => {
//     let intid = setInterval(()=>{
//     timer.textContent = a;
//     a++;
// },1000);
// }, 3000);


// stoptimer.addEventListener('click', ()=>{
//     clearInterval(intid);
// })

// reset.addEventListener('click', ()=>{
//     clearInterval();
//     a = 0;
//     timer.textContent = a;
// })

// const productDiv = document.querySelector('.product');
const products = document.querySelector('.product');
async function fetchProduct() {
    try{
        await fetch('https://fakestoreapi.com/products/')
        .then(res=>res.json())
        .then((data) => {
            console.log(data);
            if (data.length < 0) {
                alert('No products found');
            }
            data.map((p, index)=>{
                let y = `
            <div class="prod" key="${index}">
                    <img src="${p.image}" alt="">
                <h3>${p.title}</h3>
                <p>Price: $${p.price}</p>
                <p>Category: ${p.category}</p>
                <p>Rating: ${p.rating.rate}</p>
                <button onclick="addCart(${p.id})">Add to cart</button>
            </div>`;
    products.innerHTML += y;
            })   
           });

    } catch(error) {
        console.log(error);
    }
}

fetchProduct();

async function addCart(id) {
    await fetch(`https://fakestoreapi.com/products/${id}`)
    .then(res => res.json())
    .then((data) => {
        // console.log(data);
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        cart.push(data);
        localStorage.setItem('cart', JSON.stringify(cart));
        alert('Product added to cart');
        console.log(cart);
    });
}