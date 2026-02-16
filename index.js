// Dropdown Menu

let subMenu = document.getElementById("subMenu");
let divBlocker = document.querySelector(".div-blocker");
let userPic = document.querySelector('.user-pic')

function toggleMenu(){
    subMenu.classList.toggle("open-menu");
    divBlocker.classList.toggle("active");
}

divBlocker.addEventListener('click', toggleMenu);
userPic.addEventListener('click', toggleMenu);


// Img Slider

document.addEventListener('DOMContentLoaded', function() {
    const slider = document.querySelector('.slider');
    const list = slider.querySelector('.list');
    const items = slider.querySelectorAll('.item');
    const dots = slider.querySelectorAll('.dots li');
    const totalItems = items.length;
    let currentIndex = 0;
    const slideIntervalTime = 5000;
    let slideInterval;

    function goToSlide(index) {
        if (index >= totalItems) {
            currentIndex = 0;
        } else if (index < 0) {
            currentIndex = totalItems - 1;
        } else {
            currentIndex = index;
        }
        const offset = -currentIndex * 100;
        list.style.transform = `translateX(${offset}vw)`;
        updateDots();
    }

    function updateDots() {
        dots.forEach((dot, index) => {
            if (index === currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    // Fungsi untuk berpindah ke slide berikutnya
    function nextSlide() {
        goToSlide(currentIndex + 1);
    }

    // Mulai interval auto-slide
    function startSlideInterval() {
        slideInterval = setInterval(nextSlide, slideIntervalTime);
    }

    // Hentikan interval auto-slide
    function stopSlideInterval() {
        clearInterval(slideInterval);
    }

    // Inisialisasi slider
    function initSlider() {
        goToSlide(currentIndex);
        startSlideInterval();

        // Tambahkan event listener pada setiap dot
        dots.forEach((dot, index) => {
            dot.addEventListener('click', function() {
                goToSlide(index);
                stopSlideInterval();
                startSlideInterval();
            });
        });

        // Opsional: Pause saat hover
        slider.addEventListener('mouseenter', stopSlideInterval);
        slider.addEventListener('mouseleave', startSlideInterval);
    }

    // Panggil inisialisasi slider
    initSlider();
});