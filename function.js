
// function displayName() {
//     console.log(`Tega`);
// }
// displayName();

// Argument functions
function addNum(a, b) {
    let add = a + b;
    console.log(`${a} + ${b} = ${add}`);
}
let num1 = prompt(`Num1`);
let num2 = prompt(`Num2`)
let op = prompt("Enter operation")
addNum(parseInt(num1), parseInt(num2));

function subNum(j, c) {
    let sub = j - c;
    console.log(`${j} - ${c} = ${sub}`)
    
}

function calculator(x, y, z) {
    if (z=='-') {
        subNum(parseInt(x), parseInt(y));
    } else if(z=='+'){
        addNum(parseInt(x), parseInt(y));
    }
    else{
        alert('wrong input')
    }
}


function displayName() {
    let xName = "chi";
    return xName;
    
}
let r = displayName();
console.log(r);
