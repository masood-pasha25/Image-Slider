jQuery(document).ready(function ($) {
    $(".slider-img").on("click", function () {
      $(".slider-img").removeClass("active");
      $(this).addClass("active");
  
      // Scroll the parent container to the clicked image
      const container = $(".slider-images")[0];
      const imageOffsetLeft = $(this).position().left;
      const containerScrollLeft = container.scrollLeft;
  
      container.scrollTo({
        left: containerScrollLeft + imageOffsetLeft - container.clientWidth / 2 + $(this).width() / 2,
        behavior: "smooth"
      });
    });
  });