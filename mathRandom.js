
Math.random(1, 20);
let x = Math.floor(Math.random() * 20) + 1;
let y = prompt("Guess a number between 1 and 20");
if (x == y) {
    alert("Congratulations! You guessed right.");
} else if (x > y) {
    alert("Your guess is too low. The number was " + x);
}
else if (x < y) {
    alert("Your guess is too high. The number was " + x);
}
else {
    alert("Invalid input. Please enter a number between 1 and 20.");
}