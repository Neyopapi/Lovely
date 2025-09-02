
const box = document.querySelector('.box');
const texta = document.querySelector('.texta');
const para = document.querySelector('.textb');
const tableBody = document.querySelector('.tb');
const elf = document.querySelector('.btn');

// para.addEventListener('mouseover', ()=>{
//   texta.textContent = "WHO ARE YOU"
// })

elf.addEventListener('click', ()=>{
  // texta.textContent = "Mixed feelings";
  // texta.style.color = 'cyan'
  // texta.style.backgroundColor = 'black'
  container.classlist.toggle('light');
  if (container.classlist.contains('light')) {
    button.textContent = "DARK MODE";
  }else{
      button.textContent = "LIGHT MODE";
    }
    
})


// console.log(texta);
// texta.innerHTML = 'Who are you! <a href="https://google.com"> click Me </a>';

// const products = [
//     {
//         productName : "Electric fan",
//         model : "Lontor",
//         price : 150000,
//         color : ["White", "Grey"],
//         isAvailable : false,
//         image: 'tyre.jpeg'
//     },
//       {
//         productName : "laptop",
//         model : "MacBook Air",
//         price : 1500000,
//         color : ["Black", "Grey"],
//         isAvailable : true,
//         image: 'tyre.jpeg'
//     },
//       {
//         productName : "Laptop",
//         model : "Dell Xps",
//         price : 1350000,
//         color : ["White", "Grey", "Black"],
//         isAvailable : true
//     },
//       {
//         productName : "Wrist Watch",
//         model : "Cartier",
//         price : 105000,
//         color : ["Silver",],
//         isAvailable : true
//     },
//       {
//         productName : "Phone",
//         model : "Samsung",
//         price : 190000,
//         color : ["White", "Grey", "Black"],
//         isAvailable : true
//     },
// ];

// products.map((pro, i)=>{
//     let y = `
//        <tr>
//        <td>${i + 1}</td>
//        <td><img src='${pro.image}' width= '100px' height= '100px' alt='No image'/></td>
//        <td>${pro.productName}</td>
//        <td>${pro.model}</td>
//        <td> &#8358; ${pro.price.toLocaleString()}</td>
//        <td>${pro.color.join(' , ') || 'no color available'}</td>
//        <td>${pro.isAvailable ? 'in-stock': 'out of stock'}</td>
//        </tr>
//     `;
//     tableBody.innerHTML += y;
// })

function changeText(){

}