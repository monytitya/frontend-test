//For login
document.getElementById('loginForm').addEventListener('submit', function (event) {
            event.preventDefault(); 

            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value.trim();

        
            if (email === "admin@example.com" && password === "123456") {
                alert("Login successful!");
                window.location.href = "./index.html";
            } else {
                alert("Invalid email or password!");
            }
        });


const swiper = new Swiper('.swiper1', {
  loop: true,
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  effect: 'fade',
  speed: 800,
});

