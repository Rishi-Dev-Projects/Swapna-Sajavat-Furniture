// Product Data (same as main site)
const productsData = [
    {
        id: 1,
        name: "Premium Wooden Bed",
        category: "Beds",
        material: "Solid Teak Wood",
        price: "₹45,000",
        image: "Image 1.jpg",
        description: "Elegant wooden bed crafted from premium teak wood with intricate designs. Perfect for modern bedrooms."
    },
    {
        id: 2,
        name: "Luxury Sofa Set",
        category: "Sofas",
        material: "Premium Fabric & Wood",
        price: "₹65,000",
        image: "Image 2.jpg",
        description: "Comfortable 3-seater sofa with premium upholstery and solid wood frame. Ideal for living rooms."
    },
    {
        id: 3,
        name: "Modern Dining Table",
        category: "Dining Tables",
        material: "Sheesham Wood",
        price: "₹38,000",
        image: "Image 3.jpg",
        description: "Spacious 6-seater dining table with elegant finish. Perfect for family gatherings."
    },
    {
        id: 4,
        name: "Designer Wardrobe",
        category: "Wardrobes",
        material: "Engineered Wood",
        price: "₹55,000",
        image: "Image 4.jpg",
        description: "Spacious wardrobe with multiple compartments and mirror. Optimized storage solution."
    },
    {
        id: 5,
        name: "Executive Office Desk",
        category: "Office Furniture",
        material: "Premium Wood",
        price: "₹42,000",
        image: "Image 5.jpg",
        description: "Professional office desk with ample workspace and storage drawers. Perfect for home offices."
    },
    {
        id: 6,
        name: "Contemporary TV Unit",
        category: "TV Units",
        material: "Walnut Finish",
        price: "₹28,000",
        image: "Image 1.jpg",
        description: "Modern TV unit with storage compartments. Sleek design for contemporary homes."
    }
];

// Get product ID from URL
function getProductIdFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return parseInt(urlParams.get('id')) || 1;
}

// Load product details
function loadProductDetails() {
    const productId = getProductIdFromURL();
    const product = productsData.find(p => p.id === productId);
    
    if (!product) {
        window.location.href = 'index.html';
        return;
    }
    
    // Update page title
    document.title = `${product.name} - Swapna Sajavat`;
    
    // Update breadcrumb
    document.getElementById('breadcrumbProduct').textContent = product.name;
    
    // Update product details
    document.getElementById('productCategory').textContent = product.category;
    document.getElementById('productTitle').textContent = product.name;
    document.getElementById('productPrice').textContent = product.price;
    document.getElementById('productMaterial').textContent = product.material;
    document.getElementById('productDescription').textContent = product.description + ' This premium furniture piece is crafted with attention to detail and designed to elevate your living space.';
    
    // Calculate original price (add 25% for discount display)
    const currentPrice = parseInt(product.price.replace(/[^0-9]/g, ''));
    const originalPrice = Math.round(currentPrice * 1.33);
    document.getElementById('originalPrice').textContent = `₹${originalPrice.toLocaleString()}`;
    
    // Update main image
    document.getElementById('mainProductImage').src = product.image;
    document.getElementById('mainProductImage').alt = product.name;
    
    // Load related products
    loadRelatedProducts(product.category, productId);
}

// Thumbnail click handler
document.querySelectorAll('.product-thumbnail').forEach(thumbnail => {
    thumbnail.addEventListener('click', function() {
        const imageSrc = this.getAttribute('data-image');
        const mainImage = document.getElementById('mainProductImage');
        
        mainImage.src = imageSrc;
        
        // Update active thumbnail
        document.querySelectorAll('.product-thumbnail').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
    });
});

// Zoom button handler
document.getElementById('zoomBtn').addEventListener('click', function() {
    const mainImage = document.getElementById('mainProductImage');
    const imageSrc = mainImage.src;
    
    // Create lightbox
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox active';
    lightbox.innerHTML = `
        <button class="lightbox-close" onclick="this.parentElement.remove(); document.body.style.overflow='auto';">
            <i class="fas fa-times"></i>
        </button>
        <img src="${imageSrc}" alt="Zoomed Image">
    `;
    
    document.body.appendChild(lightbox);
    document.body.style.overflow = 'hidden';
    
    // Close on background click
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            lightbox.remove();
            document.body.style.overflow = 'auto';
        }
    });
});

// Load related products
function loadRelatedProducts(category, currentProductId) {
    const relatedProducts = productsData.filter(p => 
        p.category === category && p.id !== currentProductId
    ).slice(0, 4);
    
    // If not enough products in same category, add others
    if (relatedProducts.length < 4) {
        const otherProducts = productsData.filter(p => 
            p.id !== currentProductId && !relatedProducts.includes(p)
        );
        relatedProducts.push(...otherProducts.slice(0, 4 - relatedProducts.length));
    }
    
    const grid = document.getElementById('relatedProductsGrid');
    grid.innerHTML = '';
    
    relatedProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-material">${product.material}</p>
                <p class="product-price">${product.price}</p>
                <button class="product-btn" onclick="window.location.href='product-detail.html?id=${product.id}'">
                    View Details
                </button>
            </div>
        `;
        grid.appendChild(productCard);
    });
}

// Mobile Navigation Toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
        backToTop.classList.add('visible');
    } else {
        navbar.classList.remove('scrolled');
        backToTop.classList.remove('visible');
    }
});

// Back to Top Button
backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    loadProductDetails();
});
