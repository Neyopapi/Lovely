
const form = document.querySelector('.profile');
const error = document.querySelector('.error');

form.addEventListener('submit', (event)=>{
    event.preventDefault();
    const user = document.getElementById('username');
  
    let passv = password.value;
    let userv = user.value;

    if (userv == '' || userv == null) {
        error.textContent = 'username is required';
    }

        
    
})
  const password = document.getElementById('password');
  password.addEventListener('keyup', ()=>{
    let passv = password.value;
     const pattern = /^[a-zA-Z0-9]{5,}$/; //At least 5 alphanumeric characters
    if (pattern.test(passv) == null) {
        error.textContent = 'invalid password format';
} else {
    error.textContent = '';
}
})
const list = document.querySelector('.list');

let p = JSON.parse(localStorage.getItem('userprofile'));
console.log(p);

let s = `
<li>Username: ${p.username}</li>
<li>email: ${p.email}</li>
<li>Date of birth: ${p.dateofbirth}</li>
`;
list.innerHTML += s;