
// let word = 'amaka';
// let y = Array.from(word);
// console.log(y);

// let score = [58, 34, 89, 50, 72 ]
// // console.log(score[3]);

// for (let a = 0; a < score.length; a++) {
//     console.log(score[a]);
    
// }


// let colors = ['Blue', 'Red', 'Green']
// console.log(colors);

// console.log(colors[2])

// console.log(colors.length);
// for (let t = 0; t < colors.length; t++) {
//     console.log(colors[t]);
    
// }


// Array method 
let colors = ['Blue', 'Red', 'Green']
let subject = ['Maths', 'English', 'Science', 'Computer', 'Physics', 'Biology']
let scores = [30, 40, 70, 68, 90, 35]
// let hasRed = colors.includes('yellow');
// console.log(hasRed);

// let y = parseInt (prompt("Enter a score"));
// let hasScore = scores.includes(y);
// if (hasScore) {
//     alert("Yes someone got this score");
// } else{
//     alert("No one has this score");
// }

// sort method
// console.log(scores);
// scores.sort((a, b) => b - a);
// // how to rearrange in alphabetical order 
// colors.sort((a, b) => a.localeCompare(b));
// console.log(colors);

// foreach method
// scores.forEach((score) => {
// console.log(`The score is ${score}%`)
// })

//  map method
// scores.map((score, index) =>{
//     console.log(`The index of ${score} is ${index}`)
// });

// filter method 
// let newscores = scores.filter((j)=> j > 50 && j < 90);
// console.log(newscores);

subject.map((sub, i) => {
    console.log(`${sub}: ${scores[i] || 0}`)
})