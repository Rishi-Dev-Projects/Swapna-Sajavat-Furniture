// Product Data Structure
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

// Categories Data
const categoriesData = [
    { name: "Beds", icon: "fa-bed", image: "Image 1.jpg", count: "50+ Designs" },
    { name: "Sofas", icon: "fa-couch", image: "Image 2.jpg", count: "40+ Designs" },
    { name: "Dining Tables", icon: "fa-utensils", image: "Image 3.jpg", count: "35+ Designs" },
    { name: "Wardrobes", icon: "fa-door-closed", image: "Image 4.jpg", count: "45+ Designs" },
    { name: "Office Furniture", icon: "fa-briefcase", image: "Image 5.jpg", count: "30+ Designs" },
    { name: "TV Units", icon: "fa-tv", image: "Image 1.jpg", count: "25+ Designs" },
    { name: "Chairs", icon: "fa-chair", image: "Image 2.jpg", count: "60+ Designs" },
    { name: "Storage Furniture", icon: "fa-box", image: "Image 3.jpg", count: "40+ Designs" }
];

// Gallery Images
const galleryImages = [
    "Image 1.jpg",
    "Image 2.jpg",
    "Image 3.jpg",
    "Image 4.jpg",
    "Image 5.jpg"
];

// Testimonials Data
const testimonialsData = [
    {
        name: "Rajesh Patel",
        location: "Bopal, Ahmedabad",
        rating: 5,
        text: "Excellent quality furniture and outstanding service! We furnished our entire home from Swapna Sajavat. The team was very helpful in selecting the right pieces for our space."
    },
    {
        name: "Priya Shah",
        location: "Satellite, Ahmedabad",
        rating: 5,
        text: "Beautiful designs and premium quality at affordable prices. The custom wardrobe they made for us is exactly what we wanted. Highly recommended!"
    },
    {
        name: "Amit Desai",
        location: "Vastrapur, Ahmedabad",
        rating: 5,
        text: "Best furniture showroom in Ahmedabad! Great collection of office furniture. The delivery was prompt and the installation team was professional."
    },
    {
        name: "Neha Mehta",
        location: "Thaltej, Ahmedabad",
        rating: 5,
        text: "Amazing experience! The staff helped us choose the perfect dining set. The quality is exceptional and the prices are very reasonable."
    }
];

// DOM Elements
const loader = document.getElementById('loader');
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const backToTop = document.getElementById('backToTop');
const contactForm = document.getElementById('contactForm');

// Loading Animation
window.addEventListener('load', () => {
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 1500);
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
        backToTop.classList.add('visible');
    } else {
        navbar.classList.remove('scrolled');
        backToTop.classList.remove('visible');
    }
});

// Mobile Navigation Toggle
navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Active Navigation Link
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Back to Top Button
backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Hero Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const prevSlideBtn = document.getElementById('prevSlide');
const nextSlideBtn = document.getElementById('nextSlide');

function showSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    
    currentSlide = (n + slides.length) % slides.length;
    
    slides[currentSlide].classList.add('active');
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

prevSlideBtn.addEventListener('click', prevSlide);
nextSlideBtn.addEventListener('click', nextSlide);

// Auto slide
let slideInterval = setInterval(nextSlide, 5000);

// Pause auto slide on hover
document.querySelector('.hero').addEventListener('mouseenter', () => {
    clearInterval(slideInterval);
});

document.querySelector('.hero').addEventListener('mouseleave', () => {
    slideInterval = setInterval(nextSlide, 5000);
});

// Render Categories
function renderCategories() {
    const categoryGrid = document.getElementById('categoryGrid');
    categoryGrid.innerHTML = '';
    
    categoriesData.forEach(category => {
        const categoryCard = document.createElement('div');
        categoryCard.classList.add('category-card');
        categoryCard.innerHTML = `
            <img src="${category.image}" alt="${category.name}">
            <div class="category-overlay">
                <div class="category-info">
                    <h3>${category.name}</h3>
                    <p>${category.count}</p>
                </div>
            </div>
        `;
        categoryCard.addEventListener('click', () => filterProducts(category.name));
        categoryGrid.appendChild(categoryCard);
    });
}

// Render Products
function renderProducts(filter = 'all') {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';
    
    const filteredProducts = filter === 'all' 
        ? productsData 
        : productsData.filter(product => product.category === filter);
    
    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-material">${product.material}</p>
                <p class="product-price">${product.price}</p>
                <button class="product-btn" onclick="window.location.href='product-detail.html?id=${product.id}'">View Details</button>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Create Filter Buttons
function createFilterButtons() {
    const filterButtons = document.getElementById('filterButtons');
    const categories = ['all', ...new Set(productsData.map(p => p.category))];
    
    filterButtons.innerHTML = '';
    
    categories.forEach(category => {
        const button = document.createElement('button');
        button.classList.add('filter-btn');
        if (category === 'all') button.classList.add('active');
        button.textContent = category === 'all' ? 'All Products' : category;
        button.setAttribute('data-filter', category);
        button.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            renderProducts(category);
        });
        filterButtons.appendChild(button);
    });
}

// Filter Products by Category
function filterProducts(category) {
    document.querySelector('#products').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
        const filterBtn = document.querySelector(`[data-filter="${category}"]`);
        if (filterBtn) {
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            filterBtn.classList.add('active');
            renderProducts(category);
        }
    }, 500);
}

// Product Modal
function openProductModal(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');
    
    // Create multiple images for the product (using same image for demo)
    const productImages = [product.image, product.image, product.image, product.image];
    
    modalBody.innerHTML = `
        <div class="modal-product-grid">
            <div class="modal-product-images">
                <div class="modal-main-image" id="modalMainImage">
                    <img src="${product.image}" alt="${product.name}">
                    <div class="modal-image-badge">
                        <i class="fas fa-star"></i> Premium Quality
                    </div>
                </div>
                <div class="modal-thumbnail-grid">
                    ${productImages.map((img, index) => `
                        <div class="modal-thumbnail ${index === 0 ? 'active' : ''}" onclick="changeModalImage('${img}', ${index})">
                            <img src="${img}" alt="View ${index + 1}">
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="modal-product-details">
                <span class="modal-product-category">
                    <i class="fas fa-tag"></i> ${product.category}
                </span>
                
                <h2 class="modal-product-title">${product.name}</h2>
                
                <div class="modal-product-rating">
                    <div class="modal-rating-stars">
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                    </div>
                    <span class="modal-rating-text">(5.0) 128 Reviews</span>
                </div>
                
                <div class="modal-product-price">
                    ${product.price}
                    <span class="modal-price-original">₹${parseInt(product.price.replace(/[^0-9]/g, '')) + 15000}</span>
                </div>
                
                <div class="modal-product-divider"></div>
                
                <div class="modal-product-info-grid">
                    <div class="modal-info-item">
                        <div class="modal-info-icon">
                            <i class="fas fa-cube"></i>
                        </div>
                        <div class="modal-info-text">
                            <h4>Material</h4>
                            <p>${product.material}</p>
                        </div>
                    </div>
                    <div class="modal-info-item">
                        <div class="modal-info-icon">
                            <i class="fas fa-truck"></i>
                        </div>
                        <div class="modal-info-text">
                            <h4>Delivery</h4>
                            <p>3-5 Days</p>
                        </div>
                    </div>
                    <div class="modal-info-item">
                        <div class="modal-info-icon">
                            <i class="fas fa-shield-alt"></i>
                        </div>
                        <div class="modal-info-text">
                            <h4>Warranty</h4>
                            <p>2 Years</p>
                        </div>
                    </div>
                    <div class="modal-info-item">
                        <div class="modal-info-icon">
                            <i class="fas fa-check-circle"></i>
                        </div>
                        <div class="modal-info-text">
                            <h4>Availability</h4>
                            <p>In Stock</p>
                        </div>
                    </div>
                </div>
                
                <div class="modal-product-description">
                    <h3>Description</h3>
                    <p>${product.description}</p>
                    <p>This premium furniture piece is crafted with attention to detail and designed to elevate your living space. Made from high-quality materials, it combines functionality with aesthetic appeal.</p>
                </div>
                
                <div class="modal-product-features">
                    <h3>Key Features</h3>
                    <div class="modal-features-list">
                        <div class="modal-feature-item">
                            <i class="fas fa-check-circle"></i>
                            <span>Premium quality ${product.material}</span>
                        </div>
                        <div class="modal-feature-item">
                            <i class="fas fa-check-circle"></i>
                            <span>Expert craftsmanship and attention to detail</span>
                        </div>
                        <div class="modal-feature-item">
                            <i class="fas fa-check-circle"></i>
                            <span>Durable construction for long-lasting use</span>
                        </div>
                        <div class="modal-feature-item">
                            <i class="fas fa-check-circle"></i>
                            <span>Easy to maintain and clean</span>
                        </div>
                        <div class="modal-feature-item">
                            <i class="fas fa-check-circle"></i>
                            <span>Modern design that complements any decor</span>
                        </div>
                    </div>
                </div>
                
                <div class="modal-product-actions">
                    <a href="tel:+918511788003" class="modal-action-btn modal-btn-primary">
                        <i class="fas fa-phone-alt"></i>
                        <span>Call for Inquiry</span>
                    </a>
                    <a href="#contact" class="modal-action-btn modal-btn-secondary" onclick="closeModal()">
                        <i class="fas fa-envelope"></i>
                        <span>Send Message</span>
                    </a>
                </div>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function changeModalImage(imageSrc, index) {
    const mainImage = document.querySelector('#modalMainImage img');
    const thumbnails = document.querySelectorAll('.modal-thumbnail');
    
    mainImage.src = imageSrc;
    
    thumbnails.forEach((thumb, i) => {
        if (i === index) {
            thumb.classList.add('active');
        } else {
            thumb.classList.remove('active');
        }
    });
}

function closeModal() {
    const modal = document.getElementById('productModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalOverlay').addEventListener('click', closeModal);

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Render Gallery
function renderGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    galleryGrid.innerHTML = '';
    
    galleryImages.forEach((image, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.classList.add('gallery-item');
        galleryItem.innerHTML = `
            <img src="${image}" alt="Gallery Image ${index + 1}">
            <div class="gallery-overlay">
                <i class="fas fa-search-plus"></i>
            </div>
        `;
        galleryItem.addEventListener('click', () => openLightbox(index));
        galleryGrid.appendChild(galleryItem);
    });
}

// Lightbox
let currentLightboxImage = 0;

function openLightbox(index) {
    currentLightboxImage = index;
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    
    lightboxImage.src = galleryImages[currentLightboxImage];
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function nextLightboxImage() {
    currentLightboxImage = (currentLightboxImage + 1) % galleryImages.length;
    document.getElementById('lightboxImage').src = galleryImages[currentLightboxImage];
}

function prevLightboxImage() {
    currentLightboxImage = (currentLightboxImage - 1 + galleryImages.length) % galleryImages.length;
    document.getElementById('lightboxImage').src = galleryImages[currentLightboxImage];
}

document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
document.getElementById('lightboxNext').addEventListener('click', nextLightboxImage);
document.getElementById('lightboxPrev').addEventListener('click', prevLightboxImage);

// Close lightbox on background click
document.getElementById('lightbox').addEventListener('click', (e) => {
    if (e.target.id === 'lightbox') {
        closeLightbox();
    }
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('lightbox');
    if (lightbox.classList.contains('active')) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') nextLightboxImage();
        if (e.key === 'ArrowLeft') prevLightboxImage();
    }
});

// Render Testimonials
function renderTestimonials() {
    const testimonialsSlider = document.getElementById('testimonialsSlider');
    testimonialsSlider.innerHTML = '';
    
    testimonialsData.forEach((testimonial, index) => {
        const testimonialCard = document.createElement('div');
        testimonialCard.classList.add('testimonial-card');
        if (index === 0) testimonialCard.classList.add('active');
        
        const stars = '<i class="fas fa-star"></i>'.repeat(testimonial.rating);
        const initials = testimonial.name.split(' ').map(n => n[0]).join('');
        
        testimonialCard.innerHTML = `
            <div class="testimonial-rating">${stars}</div>
            <p class="testimonial-text">"${testimonial.text}"</p>
            <div class="testimonial-author">
                <div class="author-avatar">${initials}</div>
                <div class="author-info">
                    <h4>${testimonial.name}</h4>
                    <p>${testimonial.location}</p>
                </div>
            </div>
        `;
        testimonialsSlider.appendChild(testimonialCard);
    });
}

// Testimonials Slider
let currentTestimonial = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');

function showTestimonial(n) {
    const cards = document.querySelectorAll('.testimonial-card');
    cards.forEach(card => card.classList.remove('active'));
    
    currentTestimonial = (n + cards.length) % cards.length;
    cards[currentTestimonial].classList.add('active');
}

function nextTestimonial() {
    showTestimonial(currentTestimonial + 1);
}

function prevTestimonial() {
    showTestimonial(currentTestimonial - 1);
}

document.getElementById('nextTestimonial').addEventListener('click', nextTestimonial);
document.getElementById('prevTestimonial').addEventListener('click', prevTestimonial);

// Auto rotate testimonials
setInterval(nextTestimonial, 6000);

// Contact Form Submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;
    
    // Here you would typically send the form data to a server
    // For now, we'll just show an alert
    alert(`Thank you ${name}! We have received your inquiry and will contact you soon at ${phone}.`);
    
    // Reset form
    contactForm.reset();
});

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.category-card, .product-card, .feature-card, .gallery-item');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Initialize all functions
document.addEventListener('DOMContentLoaded', () => {
    renderCategories();
    createFilterButtons();
    renderProducts();
    renderGallery();
    renderTestimonials();
});

// Schema Markup for SEO
const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "FurnitureStore",
    "name": "Swapna Sajavat",
    "description": "Ahmedabad's largest furniture showroom for premium home and office furniture",
    "address": {
        "@type": "PostalAddress",
        "streetAddress": "9, Bhavya Park, Opp. Govt. Tubewell, Bopal",
        "addressLocality": "Ahmedabad",
        "addressRegion": "Gujarat",
        "postalCode": "380058",
        "addressCountry": "IN"
    },
    "telephone": ["+918511788003", "+919173361575"],
    "openingHours": "Mo-Sa 10:00-20:00, Su 11:00-18:00",
    "priceRange": "₹₹₹"
};

// Add schema to page
const script = document.createElement('script');
script.type = 'application/ld+json';
script.text = JSON.stringify(schemaMarkup);
document.head.appendChild(script);
