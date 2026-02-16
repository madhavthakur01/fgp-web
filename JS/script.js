window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    const statusText = document.querySelector('.loader-status');
    
    // Smooth text changing effect
    const messages = ["Connecting to Servers...", "Loading Assets...", "Ready to Explore"];
    let i = 0;
    const interval = setInterval(() => {
        if(i < messages.length) {
            statusText.textContent = messages[i];
            i++;
        }
    }, 60);

    setTimeout(() => {
        preloader.classList.add('preloader-hide');
        clearInterval(interval);
    }, 2200);
});
// 1. Initialize Typed.js
var typed = new Typed('#typed-element', {
    // Adding more professional phrases to match the new theme
    strings: [
        'FGP Raebareli', 
        'Technical Innovation', 
        'Engineering Excellence',
        'A Legacy of Success'
    ],
    typeSpeed: 100,       // Slightly slower for better readability
    backSpeed: 70,        // Faster deleting feel
    backDelay: 2000,      // Wait 2 seconds before deleting (lets users read it)
    startDelay: 500,      // Small pause before starting
    loop: true,
    showCursor: true,     // Shows the blinking cursor
    cursorChar: ' ',      // Style of the cursor
});



// 3. Initialize AOS
document.addEventListener('DOMContentLoaded', function() {
    // 1. AOS Init
    AOS.init({
        duration: 800,
        once: true,
        offset: 100
    });

    // 2. Swiper & Typed Init (your existing code here)
    
    // 3. Force refresh after everything is loaded
    window.onload = function() {
        AOS.refresh();
    };
});
var swiper = new Swiper(".heroSwiper", {
    effect: "fade",
    fadeEffect: {
        crossFade: true // This prevents the white flash between slides
    },
    loop: true,
    speed:2000, // Duration of the transition in ms
    autoplay: {
        delay: 10000,
        disableOnInteraction: false,
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
});
var deptSwiper = new Swiper(".deptSwiper", {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    autoplay: {
        delay: 3500,
        disableOnInteraction: false,
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    breakpoints: {
        768: {
            slidesPerView: 2,
        },
        1024: {
            slidesPerView: 3,
        }
    }
});
var recruiterSwiper = new Swiper(".recruiterSwiper", {
    slidesPerView: 2,
    spaceBetween: 30,
    loop: true,
    autoplay: {
        delay: 2000,
        disableOnInteraction: false,
    },
    breakpoints: {
        576: { slidesPerView: 3 },
        768: { slidesPerView: 4 },
        1024: { slidesPerView: 6 }
    }
});