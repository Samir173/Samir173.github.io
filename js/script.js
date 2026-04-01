// Document Ready
$(function () {
  // Window scroll
  $(window).on("scroll", function () {
    var scrollTop = $(window).scrollTop();
    if (scrollTop >= 100) {
      $(".header-nav").addClass("header-background-change");
    } else {
      $(".header-nav").removeClass("header-background-change");
    }
  });
  // Typing animation effect
  new Typed("#type-it", {
    strings: ["Designer", "Developer"],
    typeSpeed: 80,
    loop: true,
  });

  document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      const navbarCollapse = document.querySelector('.navbar-collapse');
      if (navbarCollapse.classList.contains('show')) {
        new bootstrap.Collapse(navbarCollapse).hide();
      }
    });
  });
  
});
