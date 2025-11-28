const navLinks =document.querySelectorAll(".nav-menu .nav-link");
const menuOpenButton =document.querySelector("#menu-open-button");
const menuCloseButton =document.querySelector("#menu-close-button");

menuOpenButton.addEventListener("click", () => {
    // Toggle mobile menu visibility
    document.body.classList.toggle("show-mobile-menu");
});

//close menu when the close button is clicked
menuCloseButton.addEventListener("click", () => menuOpenButton.click ());

//close menu when the nav link is clicked
navLinks.forEach(link => {
  link.addEventListener("click", () => menuOpenButton.click());
})

// Initialize Swiper
const swiper = new Swiper('.slider-wrapper', {
  loop: true,
  grabCursor: true,
  spaceBetween: 25,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  //responsive breakpoints
  breakpoints: {
         0:{
       slidesPerView: 1
     },
     768:{
         slidesPerView: 2
     },
     1024:{
         slidesPerView: 3
   }
  }
});

//dari
function toggleMenu() {
  document.querySelector('nav ul').classList.toggle('active');
  document.querySelector('.toggle-btn').classList.toggle('active');
}

const container = document.querySelector('.menu-container');
let scrollAmount = 0;

setInterval(() => {
  scrollAmount += 260; // width of card + gap
  if(scrollAmount > container.scrollWidth - container.clientWidth){
    scrollAmount = 0;
  }
  container.scrollTo({
    left: scrollAmount,
    behavior: 'smooth'
  });

  // document.getElementById("contactForm").addEventListener("submit", function(e) {
  //     e.preventDefault();
  //     alert("☕ Message Sent! We’ll contact you soon.");
  //     this.reset();
  //   });
}, 3000);
