// Contact form handler
const contactForm = document.getElementById('f');
if (contactForm) {
  contactForm.addEventListener('submit',function(e){e.preventDefault();document.getElementById('ok').style.display='block';this.reset()});
}

// Subnav scroll highlighting
var links=[].slice.call(document.querySelectorAll('.subnav a:not(.cta)'));
if (links.length > 0) {
  addEventListener('scroll',function(){var y=scrollY+140,cur=null;links.forEach(function(a){var s=document.querySelector(a.getAttribute('href'));if(s&&s.offsetTop<=y)cur=a});links.forEach(function(a){a.classList.toggle('on',a===cur)})},{passive:true});
}

// Scroll Animation Observer
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all elements with animate-on-scroll class
document.addEventListener('DOMContentLoaded', () => {
  const animatedElements = document.querySelectorAll('.animate-on-scroll');
  animatedElements.forEach(el => observer.observe(el));
});
