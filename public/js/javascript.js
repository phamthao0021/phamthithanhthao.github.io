/* ===== PRODUCT 1 ===== */

const mainImg1 = document.getElementById("mainImg1");

const thumbs1 = document.querySelectorAll(".thumb1");

thumbs1.forEach(thumb => {

    thumb.addEventListener("click", () => {

        thumbs1.forEach(t => t.classList.remove("active1"));

        thumb.classList.add("active1");

        mainImg1.src = thumb.src;

    });

});


/* ===== PRODUCT 2 ===== */

const mainImg2 = document.getElementById("mainImg2");

const thumbs2 = document.querySelectorAll(".thumb2");

thumbs2.forEach(thumb => {

    thumb.addEventListener("click", () => {

        thumbs2.forEach(t => t.classList.remove("active2"));

        thumb.classList.add("active2");

        mainImg2.src = thumb.src;

    });

});


/* ===== PRODUCT 3 ===== */

const mainImg3 = document.getElementById("mainImg3");

const thumbs3 = document.querySelectorAll(".thumb3");

thumbs3.forEach(thumb => {

    thumb.addEventListener("click", () => {

        thumbs3.forEach(t => t.classList.remove("active3"));

        thumb.classList.add("active3");

        mainImg3.src = thumb.src;

    });

});
const mainImg4 = document.getElementById("mainImg4");

const thumbs4 = document.querySelectorAll(".thumb4");

thumbs4.forEach(thumb => {

    thumb.addEventListener("click", () => {

        thumbs4.forEach(t => t.classList.remove("active4"));

        thumb.classList.add("active4");

        mainImg4.src = thumb.src;

    });

});

// Lấy tất cả thumbnail
    const thumbs = document.querySelectorAll('.trend-thumb');
    // Lấy ảnh chính trong slide đang active
    function getCurrentImage() {
        const activeSlide = document.querySelector('#trendingCarousel .carousel-item.active');
        return activeSlide ? activeSlide.querySelector('.product-card img') : null;
    }

    thumbs.forEach(thumb => {
        thumb.addEventListener('click', function() {
            const newSrc = this.getAttribute('data-img');
            const currentImg = getCurrentImage();
            if (currentImg && newSrc) {
                currentImg.src = newSrc;
            }
            // Cập nhật class active cho thumbnail
            thumbs.forEach(t => t.classList.remove('active-trend'));
            this.classList.add('active-trend');
        });
    });