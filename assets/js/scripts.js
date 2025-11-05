
(function($) {
	'use strict';
	
	 const options = {
        containers: ['#swupMain', '#swupMenu'],
        animateHistoryBrowsing: true,
        linkSelector: 'a:not([data-no-swup])',
        animationSelector: '[class="mil-main-transition"]'
    };


 $('.mil-menu-btn').on("click", function () {
        $('.mil-menu-btn').toggleClass('mil-active');
        $('.mil-menu').toggleClass('mil-active');
        $('.mil-menu-frame').toggleClass('mil-active');
    });
    
   $('.mil-has-children a').on('click', function () {
        $('.mil-has-children ul').removeClass('mil-active');
        $('.mil-has-children a').removeClass('mil-active');
        $(this).toggleClass('mil-active');
        $(this).next().toggleClass('mil-active');
    });


	jQuery(document).on('ready', function(){
	
		/*PRELOADER JS*/
		$(window).on('load', function() { 
			$('.status').fadeOut();
			$('.preloader').delay(350).fadeOut('slow'); 
		}); 
		/*END PRELOADER JS*/	
			
		

		
	
			
	}); 	

//header fixed
if ($(window).width() > 739) {
  $(".dropdown-holder").on("mouseenter", function(e) {
    $(".hover-box", this).slideDown("fast");
    $(".dropdown-holder").on("mouseleave", function(e) {
      $(".hover-box", this).slideUp("fast");
    });
  });
}

document.querySelector(".toggle").addEventListener("click", function() {
  document.querySelector(".nav-menu").classList.toggle("container__open");
});

$(document).ready(function() {
    // Add scrolled class to header when scrolling
    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $('.header1').addClass('scrolled');
        } else {
            $('.header1').removeClass('scrolled');
        }
    });

    // Smooth scrolling for anchor links
    $('a[href*="#"]').on('click', function(e) {
        e.preventDefault();
        const target = $(this.hash);
        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - 80 // Adjust for header height
            }, 800);
        }
    });
});


$(function(){ 
      // scroll is still position
      var scroll = $(document).scrollTop();
      var headerHeight = $('.page-header').outerHeight();
      $(window).scroll(function() {  
        var scrolled = $(document).scrollTop();     
        if (scrolled > headerHeight){
          $('.page-header').addClass('off-canvas');
        } else {
          $('.page-header').removeClass('off-canvas');}
          if (scrolled > scroll){
               // scrolling down
           $('.page-header').removeClass('fixed');
            } else {
            //scrolling up
            $('.page-header').addClass('fixed');
          }  
        scroll = $(document).scrollTop(); 
       });
    });

$(function(){ 
      // about pagescroll is still position
      var scroll = $(document).scrollTop();
      var headerHeight = $('.about-inner-menu').outerHeight();
      $(window).scroll(function() {  
        var scrolled = $(document).scrollTop();     
        if (scrolled > headerHeight){
          $('.about-inner-menu').addClass('off-canvas');
        } else {
          $('.about-inner-menu').removeClass('off-canvas');}
          if (scrolled > scroll){
               // scrolling down
           $('.iabout-inner-menu').removeClass('fixed');
            } else {
            //scrolling up
            $('.about-inner-menu').addClass('fixed');
          }  
        scroll = $(document).scrollTop(); 
       });
    });







})(jQuery);


  

