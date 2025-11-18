AOS.init({
  duration: 1000,
  once: true,
  offset: 100
});

  AOS.init({
    duration: 1000, 
    once: true,     
    offset: 100,   
  });



  window.addEventListener("scroll", function() {
    const header = document.querySelector(".header");
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
