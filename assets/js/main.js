/*===== MENU =====*/
const triggerMenu = document.getElementById("trigger-menu");
const mobileMenuCon = document.getElementById("menu-mobile-container");
const closeMemu = document.querySelector(".dark-part");
triggerMenu.addEventListener("click", () => {
  mobileMenuCon.classList.add("active");
});
closeMemu.addEventListener("click", () => {
  mobileMenuCon.classList.remove("active");
});
/*=============== Testimonials ===============*/
const nextBtn = document.querySelector(".testimonial-con .next");
const pervBtn = document.querySelector(".testimonial-con .perv");
const items = document.querySelectorAll(".testimonial-con .testimonial-item");

let times = items.length;
let counter = 1;

nextBtn.addEventListener("click", () => {
  if (counter >= times) {
    counter = 1;
    items[0].style.marginLeft = "0";
  } else {
    items[0].style.marginLeft = `-${items[0].offsetWidth * counter}px`;
    counter++;
  }
});
pervBtn.addEventListener("click", () => {
  if (counter === 1) {
    items[0].style.marginLeft = `-${items[0].offsetWidth * (times - 1)}px`;
    counter = times;
  } else {
    items[0].style.marginLeft = `-${
      items[0].offsetWidth * (counter - 1) - items[0].offsetWidth
    }px`;
    counter--;
  }
});

/*===== GSAP ANIMATION =====*/
// Go to up
const gotoup = document.getElementById("gotoup");

window.onscroll = function () {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    gotoup.classList.add("active");
  } else {
    gotoup.classList.remove("active");
  }
};
gotoup.addEventListener("click", () => {
  (document.body.scrollTop = 0), (document.documentElement.scrollTop = 0);
});
/*===== GSAP ANIMATION =====*/
gsap.from(".logo", {
  opacity: 0,
  duration: 1,
  delay: 0.5,
  y: 10,
});
gsap.from(".menu-icon", {
  opacity: 0,
  duration: 1,
  delay: 0.7,
  y: 10,
});
gsap.from(".desktop-menu ul li", {
  opacity: 0,
  duration: 1,
  delay: 0.6,
  y: 30,
  stagger: 0.2,
});
gsap.from(".section > *", {
  opacity: 0,
  duration: 0.7,
  delay: 1,
  y: 30,
  stagger: 0.2,
});
