
const tableBody = document.querySelector('.who');

const products = [
    {
        productName: "TV",
        model: "HiTc",
        price: 750000,
        // color: ["White", "Grey"],
        // isAvailable: true,
        image: 'Tv1.jpeg'
    },
    {
        productName: "TV",
        model: "IDc",
        price: 1050000,
        // color: ["White", "Grey"],
        // isAvailable: false,
        image: 'SmTv.jpeg'
    },
    {
        productName: "Laptop",
        model: "Xp",
        price: 1150000,
        // color: ["White", "Grey"],
        // isAvailable: false,
        image: 'Laptop1.jpeg'
    },
    {
        productName: "Phone",
        model: "iPhone",
        price: 350000,
        // color: ["White"],
        // isAvailable: false,
        image: 'iPhone2.jpeg'
    },
    {
        productName: "Tv",
        model: "Avc",
        price: 1050000,
        // color: ["White", "Grey"],
        // isAvailable: false,
        image: 'AvTv.jpeg'
    },
      {
        productName: "Laptop",
        model: "Ocr",
        price: 1050000,
        // color: ["White", "Grey"],
        // isAvailable: false,
        image: 'Laptop2.jpeg'
    },
];
products.map((pro, i)=>{
    let y = `
        <div>
        <div>${i + 1}</div>
            <h2>${pro.productName}</h2>
            <p>Model: ${pro.model}</p>
            <p>Price: ${pro.price}</p>
            <img src="${pro.image}" alt="${pro.productName}" width= '100px' height= '100px' alt='No image'/ />
        </div>
    `;
    tableBody.innerHTML += y;
    // return y;
});