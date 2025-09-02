
let designers = [
  "Balenciaga",
  "Calvin Klein",
  "Christian Dior",
  "Coco Chanel",
  "Fendi",
  "Gucci",
  "Louis Vuitton",
  "Ralph Lauren",
  "Tom Ford",
  "Yves Saint Laurent",
];

let prices = [
  23000, 
  18000, 
  25000, 
  25000, 
  12000, 
  29000, 
  24000, 
  20000, 
  21000, 
  21500 
];

let sortedDesigners = [designers];
sortedDesigners.sort();

console.log("Sorted designer List:");
console.log(sortedDesigners);


let search = prompt("Enter a designer name to search");
let searchIndex = designers.indexOf(search);

if (searchIndex !== -1) {
  alert(search + " is available at $" + prices[searchIndex].toFixed(2));
} else {
  alert(search + " is not found.");
}

for (let i = 0; i < prices.length; i++) {
  if (prices[i] > 20000) {
    prices[i] = prices[i] - (prices[i] * 0.05);
  }
}


console.log("Designers with Updated Prices (after 5% discount):");
for (let i = 0; i < designers.length; i++) {
  console.log(designers[i] + " - $" + prices[i].toFixed(2));
}