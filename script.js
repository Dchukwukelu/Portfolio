const menuIcon = document.querySelector('#menu-icon');
const navLinks = document.querySelector('.nav-links');

menuIcon.onclick = ()=>{
    navLinks.classList.toggle('active');
}

  const btn = document.getElementById('contactBtn');

  btn.addEventListener('click', function() {
      alert("You are being redirected!"); 
      
      window.location.href = "https://wa.me/2347018520622?text=Hello%20Native-Tech,%20I'm%20interested%20in%20your%20products."; 
  });
