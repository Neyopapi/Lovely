
// Select input fields and the button
const username = document.getElementById('username');
const email = document.getElementById('email');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const button = document.querySelector('.btn');
const errorBox = document.getElementById('error-message'); 
const form = document.querySelector('.profile');

// button.addEventListener('click', function (event) {
//     event.preventDefault(); 

//     let forminfo = new FormData();
//     let oform = Object.fromEntries(forminfo);

//     let finalform = JSON.stringify(oform);
//     console.log(finalform);

//     let errors = ''; 

//     const usernameValue = username.value.trim();
//     const emailValue = email.value.trim();
//     const passwordValue = password.value;
//     const confirmValue = confirmPassword.value;

    
//     const usernamePattern = /^[a-zA-Z][a-zA-Z0-9]*$/;
//     if (!usernamePattern.test(usernameValue)) {
//         errors += '❌ Username must start with a letter and contain no special characters.<br>';
//     }

//     // Email must end with "@gmail.com"
//     if (!emailValue.endsWith('@gmail.com')) {
//         errors += '❌ Only Gmail addresses are allowed.<br>';
//     }

    
//     const passwordPattern = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[\W_]).{8,}$/;
//     if (!passwordPattern.test(passwordValue)) {
//         errors += '❌ Password must be at least 8 characters long and include a capital letter, small letter, number, and special character.<br>';
//     }

//     // Confirm password must match
//     if (passwordValue !== confirmValue) {
//         errors += '❌ Passwords do not match.<br>';
//     }

//     // Show errors or success message
//     if (errors) {
//         errorBox.innerHTML = errors;
//     } else {
//         errorBox.innerHTML = '<span style="color: green;">✅ Sign-up successful!</span>';
    
//     }
// });

// password.addEventListener('keyup', function () {
//     const passwordValue = password.value;
//     const passwordPattern = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[\W_]).{8,}$/;

//     if (!passwordPattern.test(passwordValue)) {
//         errorBox.innerHTML = '⚠️ Password must have at least 8 characters with capital letter, small letter, number, and special character.';
//     } else {
//         errorBox.innerHTML = ''; 
//     }
// });
form.addEventListener('submit', (e)=>{
       e.preventDefault(); 

    let forminfo = new FormData(form);
    let oform = Object.fromEntries(forminfo);

    let finalform = JSON.stringify(oform);
    console.log(finalform);

    localStorage.setItem('userprofile', finalform);
    window.location.href = 'form.html';
})
