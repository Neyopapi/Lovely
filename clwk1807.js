
let scores = 5;
let total = 0;
for (let i = 0; i < scores.length; i++) {
    let input = prompt('Enter scores from (0-100) \n score $(i + 1):');
    let score = parseInt(input);
    total += scores[i];
}