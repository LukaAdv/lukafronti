document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
});

function loadProducts() {
    fetch('data/products.json')
        .then(response => response.json())
        .then(data => {
            const itemsContainer = document.getElementById('itemsContainer');
            itemsContainer.innerHTML = '';

            data.products.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'item-card';
                productCard.innerHTML = `
                    <img src="${product.image}" alt="${product.alt}">
                    <h3>${product.name}</h3>
                    <p class="restaurant">🍽️ ${product.restaurant}</p>
                    <p class="price">${product.price}</p>
                    <button class="order-btn">Order Now</button>
                `;
                itemsContainer.appendChild(productCard);
            });

            initializeCarousel();
            attachOrderButtonListeners();
        })
        .catch(error => console.log('Error loading products:', error));
}

function initializeCarousel() {
    const itemsContainer = document.getElementById('itemsContainer');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    let scrollPosition = 0;
    const scrollAmount = 300;

    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            scrollPosition += scrollAmount;
            itemsContainer.style.transform = `translateX(-${scrollPosition}px)`;
            updateButtons();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            scrollPosition = Math.max(0, scrollPosition - scrollAmount);
            itemsContainer.style.transform = `translateX(-${scrollPosition}px)`;
            updateButtons();
        });
    }

    function updateButtons() {
        if (!prevBtn || !nextBtn) return;
        const maxScroll = itemsContainer.scrollWidth - itemsContainer.parentElement.clientWidth;
        prevBtn.disabled = scrollPosition === 0;
        nextBtn.disabled = scrollPosition >= maxScroll;
    }

    updateButtons();
    window.addEventListener('resize', updateButtons);
}

function attachOrderButtonListeners() {
    const orderButtons = document.querySelectorAll('.order-btn');
    
    orderButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const itemName = this.parentElement.querySelector('h3').textContent;
            const itemPrice = this.parentElement.querySelector('.price').textContent;
            
            alert(`Added ${itemName} (${itemPrice}) to your cart!`);
        });
    });
}

document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        });

        document.addEventListener('click', function(e) {
            if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
            }
        });
    }
});

document.addEventListener('DOMContentLoaded', function() {
    const itemsContainer = document.getElementById('itemsContainer');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    let scrollPosition = 0;
    const scrollAmount = 300;

    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            scrollPosition += scrollAmount;
            itemsContainer.style.transform = `translateX(-${scrollPosition}px)`;
            updateButtons();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            scrollPosition = Math.max(0, scrollPosition - scrollAmount);
            itemsContainer.style.transform = `translateX(-${scrollPosition}px)`;
            updateButtons();
        });
    }

    function updateButtons() {
        if (!prevBtn || !nextBtn) return;
        const maxScroll = itemsContainer.scrollWidth - itemsContainer.parentElement.clientWidth;
        prevBtn.disabled = scrollPosition === 0;
        nextBtn.disabled = scrollPosition >= maxScroll;
    }

    updateButtons();

    window.addEventListener('resize', updateButtons);
});

document.addEventListener('DOMContentLoaded', function() {
    const deliveryBtn = document.querySelector('.btn-delivery');
    const pickupBtn = document.querySelector('.btn-pickup');

    deliveryBtn.addEventListener('click', function() {
        deliveryBtn.classList.add('active');
        pickupBtn.classList.remove('active');
    });

    pickupBtn.addEventListener('click', function() {
        pickupBtn.classList.add('active');
        deliveryBtn.classList.remove('active');
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const orderButtons = document.querySelectorAll('.order-btn');
    
    orderButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const itemName = this.parentElement.querySelector('h3').textContent;
            const itemPrice = this.parentElement.querySelector('.price').textContent;
            
            alert(`Added ${itemName} (${itemPrice}) to your cart!`);
        });
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.querySelector('.search-input');
    const addressInput = document.querySelector('.address-input');
    const findFoodBtn = document.querySelector('.find-food-btn');

    if (addressInput && findFoodBtn) {
        findFoodBtn.addEventListener('click', function() {
            const address = addressInput.value.trim();
            if (address) {
                alert(`Searching for restaurants near: ${address}`);
                // You can implement actual search functionality here
            } else {
                alert('Please enter an address');
            }
        });

        addressInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                findFoodBtn.click();
            }
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', function() {
            console.log('Searching for:', this.value);
        });
    }
});

document.addEventListener('DOMContentLoaded', function() {
    const subscribeBtn = document.querySelector('.subscribe-btn');
    const emailInput = document.querySelector('.newsletter-input input');

    if (subscribeBtn && emailInput) {
        subscribeBtn.addEventListener('click', function() {
            const email = emailInput.value.trim();
            if (email && isValidEmail(email)) {
                alert(`Thank you for subscribing with ${email}!`);
                emailInput.value = '';
            } else {
                alert('Please enter a valid email address');
            }
        });

        emailInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                subscribeBtn.click();
            }
        });
    }
});

document.addEventListener('DOMContentLoaded', function() {
    fetchWeather();
});

function fetchWeather() {
    const city = 'Tbilisi';
    const latitude = 41.7151;
    const longitude = 44.8271;

    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m&temperature_unit=celsius&timezone=auto`)
        .then(response => response.json())
        .then(data => {
            const current = data.current;
            const temp = Math.round(current.temperature_2m);
            const feelsLike = Math.round(current.apparent_temperature);

            const weatherInfo = document.getElementById('weatherInfo');
            weatherInfo.innerHTML = `
                <div class="weather-temp">${temp}&deg;C</div>
                <div class="weather-condition">Feels like ${feelsLike}&deg;C</div>
            `;
        })
        .catch(error => {
            console.log('Weather fetch error:', error);
            const weatherInfo = document.getElementById('weatherInfo');
            weatherInfo.innerHTML = '<p>Unable to load weather</p>';
        });
}


// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Smooth scroll for anchor links
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Item card click handlers
document.addEventListener('DOMContentLoaded', function() {
    const itemCards = document.querySelectorAll('.item-card');
    
    itemCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#f0f0f0';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '#f9f9f9';
        });
    });
});
