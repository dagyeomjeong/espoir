AOS.init({
       duration: 1500,
});

const creation_list = new Swiper(".creation_list", {
       loop: true,
       pagination: {
              el: ".swiper-pagination",
              type: "progressbar",
       }
});

const new_best = new Swiper(".new_best", {
       loop: true,
       spaceBetween: 50,
       centeredSlides: true,
       breakpoints: {
              0: {
                     slidesPerView: 1.5,
                     spaceBetween: 20,
              },
              800: {
                     slidesPerView: 2.3,
              },
              1000: {
                     slidesPerView: 3,
                     spaceBetween: 30,
              },
              1120: {
                     slidesPerView: 4,
                     spaceBetween: 40,
              },
       },
       autoplay: { //자동슬라이드
              delay: 2000, //2.5초 대기시간 밀리세컨 사용.. 5초=5000
              disableOnInteraction: false,//스와이프 후 자동 재생시간이 비활성화 되지 않음
       },
});






