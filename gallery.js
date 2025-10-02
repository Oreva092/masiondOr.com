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
        // Toggles the 'active' class on the main navigation bar
        navBar.classList.toggle('active');
    });
});


document.addEventListener('DOMContentLoaded', () => {
    const productGrid = document.querySelector('.product-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCount = document.getElementById('product-count');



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
            name: 'Pearl Statement Necklace',
            price: 75000,
            category: 'necklaces',
            image: 'img/Pearl-Statement-Necklace.jpg'
        },
        {
            id: 3,
            name: 'Pearl Necklace',
            price: 95000,
            category: 'necklaces',
            image: 'img/Diamond-Tennis-Bracelet.jpg'
        },
        {
            id: 4,
            name: 'Emerald Pendant Necklace',
            price: 120000,
            category: 'necklaces',
            image: 'img/emerald-pendant-necklace.jpg'
        },
        {
            id: 5,
            name: 'Swiss Luxury Watch',
            price: 150000,
            category: 'watches',
            image: 'img/swiss-luxury-watch.jpg'
        },
        {
            id: 6,
            name: 'Silver Wrist Watch',
            price: 180000,
            category: 'watches',
            image: 'img/silver-wrist-watch.jpg'
        },
        {
            id: 7,
            name: 'Classic Silver Watch',
            price: 135000,
            category: 'watches',
            image: 'img/classic-watch.jpg'
        },
        {
            id: 8,
            name: 'Bezel Watch',
            price: 220000,
            category: 'watches',
            image: 'img/bezel-watch.jpg'
        },
        {
            id: 9,
            name: 'Pearl Drop Earrings',
            price: 45000,
            category: 'earrings',
            image: 'img/pearl-drop-earrings.jpg'
        },
        {
            id: 10,
            name: 'Diamond Stud Earrings',
            price: 65000,
            category: 'earrings',
            image: 'img/diamond-stud-earrings.jpg'
        },
        {
            id: 11,
            name: 'Gold Hoop Earrings',
            price: 55000,
            category: 'earrings',
            image: 'img/Gold-Hoop-Earrings.jpg'
        },
        {
            id: 12,
            name: 'Sapphire Earrings',
            price: 85000,
            category: 'earrings',
            image: 'img/Sapphire-Chandelier-Earrings.jpg'
        },
        {
            id: 13,
            name: 'Gold Chain Bracelet',
            price: 65000,
            category: 'accessories',
            image: 'img/gold-chain-bracelet.jpg'
        },
        {
            id: 14,
            name: 'Pearl Hair Clip',
            price: 25000,
            category: 'accessories',
            image: 'img/Pearl-Hair-Clip.jpg'
        },
        {
            id: 15,
            name: 'Luxury Brooch',
            price: 35000,
            category: 'accessories',
            image: 'img/Luxury-Brooch.jpg'
        },
        {
            id: 16,
            name: 'Pearl Bracelet',
            price: 12000,
            category: 'accessories',
            image: 'img/pearl-bracelet.jpg'
        },
    ];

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
                        <input type="text" id="number" class="quantity-input" value="1" min="1" readonly>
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

    // like buttons using event delegation ---
    productGrid.addEventListener('click', (event) => {
        // Like button function
        const target = event.target;

        // Handle like button
        const likeButton = target.closest('.like-button');
        if (likeButton) {
            likeButton.classList.toggle('liked');
        }
    });

    // --- Event Listeners for filter buttons ---
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Reset active button styles
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Set active button style
            button.classList.add('active');

            const category = button.dataset.category;
            if (category === 'all') {
                renderProducts(products);
            } else {
                const filteredProducts = products.filter(product => product.category === category);
                renderProducts(filteredProducts);
            }
        });
    });

    const searchInput = document.querySelector('.searchInput');

    // search function
    searchInput.addEventListener('input', () => {
        const query = searchInput.value.toLowerCase().trim();
        const filtered = products.filter(product =>
            product.name.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query)
        );
        renderProducts(filtered);
    });

    // --- Initial render ---
    renderProducts(products);

    // sort button function
    const sortBtn = document.getElementById('sortBtn');
    let ascending = true;

    sortBtn.addEventListener('click', () => {
        const sortedProducts = [...products].sort((a, b) => {
            return ascending ? a.price - b.price : b.price - a.price;
        });

        // show sorted products
        renderProducts(sortedProducts);

        // toggle direction for next click
        ascending = !ascending;

        // button text to show sort direction
        sortBtn.innerHTML = `<i class="fa-solid fa-filter"></i> Sort by Price (${ascending ? "High → Low" : "Low → High"})`;
    })
});



// contact product for efficiency
document.querySelector('.product-grid').addEventListener('click', e => {
    if(e.target.closest('.cartBtn')){
        const card = e.target.closest('.item-card');
        const name = card.querySelector('.item-title').textContent.trim();
        const price = parseInt(
            card.querySelector('.item-price').textContent.replace(/[^\d]/g, "")
        );
        const qty = card.querySelector('.quantity-input').value || 1;
        const image = card.querySelector('img').src;

        
        // save information to localStorage
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const existing = cart.find(item => item.name === name);
    
        if(existing){
            existing.qty += qty; // add to existing quantity
        } else{
            cart.push({name, price, qty, image});
        }

        localStorage.setItem('cart', JSON.stringify(cart));

        showNotification(`${name} (${qty}) added to your cart`);

    }


});

const NotificationContainer = document.querySelector('.notification');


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