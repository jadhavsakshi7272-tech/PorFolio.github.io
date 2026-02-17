const text = ["Web Developer", "Frontend Designer", ];
let i = 0;
let j = 0;
let currentText = "";
let isDeleting = false;

function type() {
  currentText = text[i];

  if (!isDeleting) {
    j++;
    if (j === currentText.length) {
      isDeleting = true;
      setTimeout(type, 1000);
      return;
    }
  } else {
    j--;
    if (j === 0) {
      isDeleting = false;
      i = (i + 1) % text.length;
    }
  }
  document.getElementById("typing").textContent = currentText.substring(0, j);
  setTimeout(type, isDeleting ? 60 : 120);
}

type();
const skillsSection = document.querySelector("#skills");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){

      // Line Animation
      document.querySelectorAll(".progress-line").forEach(bar=>{
        bar.style.width = bar.getAttribute("data-width");
      });

      // Circle Animation
      document.querySelectorAll(".progress-circle").forEach(circle=>{
        let percent = circle.getAttribute("data-percent");
        let offset = 314 - (314 * percent)/100;
        circle.style.strokeDashoffset = offset;
      });

    }
  });
},{threshold:0.5});

observer.observe(skillsSection);

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.onclick = () => {
  navLinks.classList.toggle("active");
};
setTimeout(type, isDeleting ? 40 : 80);
































