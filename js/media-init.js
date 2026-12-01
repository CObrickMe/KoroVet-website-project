(() => {
    const reviewsSliderEl = document.querySelector('.reviews-swiper');
    if (typeof Swiper !== 'undefined' && reviewsSliderEl) {
        const initSwiper = () => {
            new Swiper(reviewsSliderEl, {
                loop: true,
                spaceBetween: 24,
                autoplay: {
                    delay: 3500,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                },
                pagination: {
                    el: '.swiper-pagination',
                    clickable: true,
                },
                navigation: {
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                },
                breakpoints: {
                    320: { slidesPerView: 1 },
                    768: { slidesPerView: 2 },
                    1024: { slidesPerView: 3 }
                }
            });
        };

        if ('IntersectionObserver' in window) {
            const swiperObserver = new IntersectionObserver((entries, observer) => {
                if (entries[0].isIntersecting) {
                    initSwiper();
                    observer.disconnect();
                }
            }, { rootMargin: '200px' });

            swiperObserver.observe(reviewsSliderEl);
        } else {
            initSwiper();
        }
    }

    if (typeof Fancybox !== 'undefined' && document.querySelector("[data-fancybox='clinic-gallery']")) {
        Fancybox.bind("[data-fancybox='clinic-gallery']", {
            Carousel: { Transition: 'fade' },
            Images: { Panzoom: { maxScale: 3 } }
        });
    }

    const typedEl = document.getElementById('typed-text');
    if (typeof Typed !== 'undefined' && typedEl) {
        const typedInstance = new Typed(typedEl, {
            strings: [
                'турбота про кожного улюбленця.',
                'сучасна діагностика 24/7.',
                'досвідчені лікарі та спокій.'
            ],
            typeSpeed: 50,
            backSpeed: 30,
            loop: true
        });

        if ('IntersectionObserver' in window) {
            const typedObserver = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    typedInstance.start();
                } else {
                    typedInstance.stop();
                }
            });

            typedObserver.observe(typedEl);
        }
    }
})();