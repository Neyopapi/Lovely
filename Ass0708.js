
// Find all posts on the page
document.querySelectorAll('.post').forEach(post => {
  const likeBtn = post.querySelector('.like-btn');
  const likeIcon = likeBtn.querySelector('i');
  const likeCount = post.querySelector('.like-count');

  // store the numeric count in a data attribute (already placed on the element)
  // We'll keep a local boolean 'liked' so we can toggle easily
  let liked = false;

  // helper to update the UI and count
  function setLikedState(isLiked) {
    liked = !!isLiked;
    if (liked) {
      // switch icon from outline to solid and color it red
      likeIcon.classList.remove('far');   // outline class (FontAwesome)
      likeIcon.classList.add('fas');      // solid class
      likeIcon.style.color = '#ed4956';   // instagram red
      // increment displayed count
      let count = parseInt(likeCount.dataset.count, 10) || 0;
      count += 1;
      likeCount.dataset.count = count;
      likeCount.textContent = count.toLocaleString() + ' likes';
    } else {
      // revert to outline
      likeIcon.classList.remove('fas');
      likeIcon.classList.add('far');
      likeIcon.style.color = '';
      let count = parseInt(likeCount.dataset.count, 10) || 0;
      count = Math.max(0, count - 1);
      likeCount.dataset.count = count;
      likeCount.textContent = count.toLocaleString() + ' likes';
    }
  }

// click on heart button
  likeBtn.addEventListener('click', () => {
    setLikedState(!liked);
  });

  // double-click on image to like with a big heart animation
  const mediaImg = post.querySelector('.post-media img');
  const mediaWrap = post.querySelector('.post-media');

  mediaImg.addEventListener('dblclick', () => {
    // if not already liked, click the like button to like
    if (!liked) setLikedState(true);

    // create the big heart element, animate then remove
    const bigHeart = document.createElement('i');
    bigHeart.className = 'fas fa-heart big-heart';
    mediaWrap.appendChild(bigHeart);

    // trigger show class in next tick to animate
    requestAnimationFrame(() => bigHeart.classList.add('show'));

    // remove after animation finishes
    setTimeout(() => bigHeart.remove(), 700);
  });

});



const post = document.querySelector('.btnpost');


post.addEventListener('click', ()=>{
const comment = document.getElementById('comment');
let cvalue = comment.value;

if (cvalue == '' || cvalue == null) {
    alert('cannot post empty comment!');
    return;
}
if (cvalue) {
    const k = JSON.parse(localStorage.getItem('comments')) || [];
    k.push(cvalue);
    localStorage.setItem('comments', JSON.stringify(k));
    comment.value = '';

    console.log(k);
    showComments();
}

})
function showComments(){
    const s = JSON.parse(localStorage.getItem('comments'));
    const cbox = document.querySelector('.comments');
    cbox.innerHTML = '';
    
    s.map((comment)=>{
        const para = document.createElement('p');
        // para.setAttribute('class', 'ptext'); to give the p tags an attribute else.g class
        para.textContent = comment;
        cbox.append(para);
    })
}
showComments();