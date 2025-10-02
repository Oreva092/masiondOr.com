document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.navLnk a');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html'; 
    

    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');   // Add class to the <a>
        }
    });
});




document.addEventListener('DOMContentLoaded', function(){
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        if(window.scrollY > 0){
            header.classList.add('bgc');
        } else{
            header.classList.remove('bgc');
        }
    });
});


// mobile menu function
document.addEventListener('DOMContentLoaded', () => {
    const navBar = document.querySelector('.navBar');
    const menuCon = document.querySelector('.menuCon');

    menuCon.addEventListener('click', () => {
        navBar.classList.toggle('active');
    });
});



const heroSection = document.getElementById('heroSection');
const prevArrow = document.querySelector('.prev-arrow');
const nextArrow = document.querySelector('.next-arrow');
const indicators = document.querySelectorAll('.indicator');

// Separate arrays for desktop and mobile images
const desktopImages = [
    'img/hero-img1.jpg',
    'img/Diamond-Tennis-Bracelet.jpg',
    'img/hero-img3.jpg',
    'img/hero-img4.jpg',
    'img/hero-img5.jpg',
];

const mobileImages = [
    'img/hero-img1.jpg',
    'img/Diamond-Tennis-Bracelet.jpg',
    'img/hero-img3.jpg',
    'img/hero-img4.jpg',
    'img/hero-img5.jpg',
];

let currentImageIndex = 0;
let autoSlideInterval; // Store the interval ID

// Function to determine the correct image set based on viewport width
function getImageSet() {
    return window.innerWidth <= 481 ? mobileImages : desktopImages;
}

function updateSlider(index) {
    const currentImageSet = getImageSet();
    heroSection.style.backgroundImage = `url('${currentImageSet[index]}')`;

    indicators.forEach(indicator => indicator.classList.remove('active'));
    indicators[index].classList.add('active');
}

function nextImage() {
    const currentImageSet = getImageSet();
    currentImageIndex = (currentImageIndex + 1) % currentImageSet.length;
    updateSlider(currentImageIndex);
}

function prevImage() {
    const currentImageSet = getImageSet();
    currentImageIndex = (currentImageIndex - 1 + currentImageSet.length) % currentImageSet.length;
    updateSlider(currentImageIndex);
}

// Function to start the automatic slideshow
function startAutoSlide() {
    // Clear any existing interval before starting a new one
    clearInterval(autoSlideInterval);
    autoSlideInterval = setInterval(nextImage, 5000);
}

nextArrow.addEventListener('click', nextImage);
prevArrow.addEventListener('click', prevImage);

indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        currentImageIndex = index;
        updateSlider(currentImageIndex);
    });
});

// A debounced resize handler to prevent performance issues
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        currentImageIndex = 0; // Reset to the first image
        updateSlider(currentImageIndex);
        startAutoSlide(); // Restart the slideshow
    }, 250); // Wait 250ms after resizing has stopped
});

// Initial setup
document.addEventListener('DOMContentLoaded', () => {
    updateSlider(currentImageIndex);
    startAutoSlide();
});


document.addEventListener('DOMContentLoaded', () => {
    const productGrid = document.querySelector('.feature-collection-container');

    const products = [
        {
            id: 1,
            name: 'Diamond Eternity Necklace',
            price: 85000,
            category: 'necklaces',
            image: 'img/diamond-eternity-necklace.jpg'
        },
        {
            id: 2,
            name: 'Swiss Luxury Watch',
            price: 150000,
            category: 'watches',
            image: 'img/swiss-luxury-watch.jpg'
        },
        {
            id: 3,
            name: 'Pearl Drop Earrings',
            price: 45000,
            category: 'earrings',
            image: 'img/pearl-drop-earrings.jpg'
        },
        {
            id: 4,
            name: 'Pearl Bracelet',
            price: 12000,
            category: 'accessories',
            image: 'img/pearl-bracelet.jpg'
        },
    ]


    // --- Function to render products ---
    const renderProducts = (productsToRender) => {
        productGrid.innerHTML = '';
        productsToRender.forEach(product => {
            const card = document.createElement('div');
            card.className = 'item-card';
            card.setAttribute('data-category', product.category);


            card.innerHTML = `
                <div class="imgCon">
                    <img src="${product.image}" alt="${product.name}">
                    <button class="like-button" aria-label="like product">
                        <i class="fa-solid fa-heart"></i>
                    </button>
                    <span class="category-tag">${product.category}</span>
                </div>
                <div class="con">
                    <h4 class="item-title">${product.name}</h4>
                    <p class="item-price">
                        ₦${product.price.toLocaleString()}
                    </p>
                    <span class="quantity-label">Qty:</span>
                    <div class="quantity-input-group">
                        <button class="quantity-btn minus-btn">-</button>
                        <input type="text" class="quantity-input" value="1" min="1" readonly>
                        <button class="quantity-btn plus-btn">+</button>
                    </div>
                    <button class="cartBtn">
                        <i class="fa-solid fa-cart-shopping"></i> Add to Cart
                    </button>
                </div>
            `;

            productGrid.appendChild(card);

            // controls
            const minusBtn = card.querySelector('.minus-btn');
            const plusBtn = card.querySelector('.plus-btn');
            const qtyInput = card.querySelector('.quantity-input');
            const addBtn = card.querySelector('.cartBtn');

            // + and - function
            minusBtn.addEventListener('click', () => {
                let qty = parseInt(qtyInput.value);
                if(qty > 1){
                    qtyInput.value = qty - 1;
                }
            });

            plusBtn.addEventListener('click', () => {
                let qty = parseInt(qtyInput.value);
                qtyInput.value = qty + 1;
            });

            // add to cart function
            addBtn.addEventListener('click', () => {
                const quantity = parseInt(qtyInput.value);
                addToCart(product, quantity);
            });
        });

        productCount.textContent = productsToRender.length;
    };


    productGrid.addEventListener('click', (event) => {
        // Handle quantity buttons
        const target = event.target;


        // Handle like button
        const likeButton = target.closest('.like-button');
        if (likeButton) {
            likeButton.classList.toggle('liked');
        }
    });

    renderProducts(products);
});


const NotificationContainer = document.querySelector('.notification');

// contact product for efficiency
document.querySelector('.feature-collection-container').addEventListener('click', e => {
    if(e.target.closest('.cartBtn')){
        const card = e.target.closest('.item-card');
        const name = card.querySelector('.item-title').textContent.trim();
        const qty = card.querySelector('.quantity-input').value || 1;
        showNotification(`${name} (${qty}) added to your cart`);
    }
});

function showNotification(message){
    const notify = document.createElement('div');
    notify.className = 'notify'

    notify.innerHTML = `
        <div class="notify-header">
            <span>Added to Cart</span>
            <span class="notify-close">&times;</span>
        </div>
        <div class="notify-body">${message}</div>    
    `;

    NotificationContainer.appendChild(notify);

    // close function
    notify.querySelector('.notify-close').addEventListener('click', () => removeNotification(notify));

    // auto remove 4 seconds
    setTimeout(() => removeNotification(notify), 5000);   
}

function removeNotification(notify){
    notify.classList.add('hide');
    notify.addEventListener('animationend', () => notify.remove());
}
