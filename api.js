
const cartcontainer = document.querySelector('.cart-container');
const totalPriceElement = document.getElementById('total-price');

let ct = JSON.parse(localStorage.getItem('cart')) || [];
let totalPrice = 0;

ct.map((item)=>{
   let g = `<div class="item">
                <img src="${item.image}" alt="">
                <div class="item-details">
                    <h3>${item.title}</h3>
                    <p>$${item.price}</p>
                    <input type="number" value="1" min="1" onchange="updateTotalPrice()" class="quantity-input">
                    <button class="remove-btn" onclick="removeItem(${item.id})">Remove</button>
                </div>
            </div>`;
   cartcontainer.innerHTML += g;
   totalPrice += parseInt(item.price);
})
totalPriceElement.textContent = totalPrice;


function updateTotalPrice() {
    let newTotalPrice = 0;
    const quantityInputs = document.querySelectorAll('.quantity-input');
    quantityInputs.forEach((input, index) => {
        const itemPrice = ct[index].price;
        const quantity = parseInt(input.value);
        let np = Math.round((itemPrice * quantity) * 100) / 100; // rounding to 2 decimal places
        newTotalPrice += parseFloat(np);
    });
    totalPriceElement.textContent = newTotalPrice;
}

updateTotalPrice();

const checkoutBtn = document.querySelector('.checkout-btn');

checkoutBtn.addEventListener('click', () => {
    if (ct.length === 0) {
        alert('Your cart is empty!');
        return;
    }


	FlutterwaveCheckout({
		public_key: 'FLWPUBK_TEST-6154c131ca10d18e1303021352cf9192-X',
		tx_ref: 'AMAKA-005${Date.now()}',
		amount: parseFloat(totalPriceElement.textContent),
		currency: 'NGN',
		payment_options: 'card, mobilemoneyghana, ussd',
		redirect_url: 'https://www.google.com/',
		// meta: {
		// 	consumer_id: 23,
		// 	consumer_mac: '92a3-912ba-1192a',
		// },
		customer: {
			email: 'Temmytommy05@gmail.com',
			phone_number: '08108066106',
			name: 'PaPi',
		},
		customizations: {
			title: 'OlaNiyi Store',
			description: 'Payment for items',
			logo: 'https://www.logolynx.com/images/logolynx/22/2239ca38f5505fbfce7e55bbc0604386.jpeg',
		},
	});
});