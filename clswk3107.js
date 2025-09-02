
const typingSpan = document.querySelector('.autotype');

const textArray = [
    'A WICKED WIZARD',
    'A SORCERER',
    'A STOIC',
    'A MASOCHIST',
    'WHO YOU THINK I AM',
];
const typingDelay = 100;
const erasingDelay = 50;
const newTextDelay = 2000;
let textArrayIndex = 0;
let charIndex = 0;

function type() {
    if (charIndex < textArray[textArrayIndex].length) {
        typingSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingDelay);
    } else{
        setTimeout(erase, newTextDelay);
    }

}

function erase() {
    if (charIndex > 0) {
        typingSpan.textContent = textArray[textArrayIndex].slice(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingDelay);
    }else{
        textArrayIndex++;
        if (textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingDelay + 500);
            
        }
    }

document.addEventListener( 'DOMContentLoaded', function(){
    setTimeout(type, newTextDelay + 100);
});