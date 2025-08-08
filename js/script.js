document.addEventListener('DOMContentLoaded', function() {
    // Enhanced Mobile menu toggle with better UX
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const mainNav = document.querySelector('.main-nav');
    const body = document.body;
    
    if (hamburgerMenu && mainNav) {
        hamburgerMenu.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            mainNav.classList.toggle('active');
            this.classList.toggle('active');
            body.classList.toggle('nav-open');
            
            // Prevent body scroll when menu is open
            if (mainNav.classList.contains('active')) {
                body.style.overflow = 'hidden';
            } else {
                body.style.overflow = '';
            }
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!hamburgerMenu.contains(e.target) && !mainNav.contains(e.target)) {
                mainNav.classList.remove('active');
                hamburgerMenu.classList.remove('active');
                body.classList.remove('nav-open');
                body.style.overflow = '';
            }
        });
        
        // Close menu when clicking on a link
        const navLinks = mainNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                mainNav.classList.remove('active');
                hamburgerMenu.classList.remove('active');
                body.classList.remove('nav-open');
                body.style.overflow = '';
            });
        });
        
        // Handle escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && mainNav.classList.contains('active')) {
                mainNav.classList.remove('active');
                hamburgerMenu.classList.remove('active');
                body.classList.remove('nav-open');
                body.style.overflow = '';
            }
        });
    }
    
    // Responsive touch improvements
    function addTouchSupport() {
        // Add touch feedback to buttons
        const buttons = document.querySelectorAll('.btn, .search-btn, .hamburger-menu');
        buttons.forEach(button => {
            button.addEventListener('touchstart', function() {
                this.style.transform = 'scale(0.95)';
            });
            
            button.addEventListener('touchend', function() {
                this.style.transform = '';
            });
        });
        
        // Improve touch scrolling for tables
        const tables = document.querySelectorAll('.comparison-table-wrapper');
        tables.forEach(table => {
            let isScrolling = false;
            let startX = 0;
            let scrollLeft = 0;
            
            table.addEventListener('touchstart', function(e) {
                isScrolling = true;
                startX = e.touches[0].pageX - table.offsetLeft;
                scrollLeft = table.scrollLeft;
            });
            
            table.addEventListener('touchmove', function(e) {
                if (!isScrolling) return;
                e.preventDefault();
                const x = e.touches[0].pageX - table.offsetLeft;
                const walk = (x - startX) * 2;
                table.scrollLeft = scrollLeft - walk;
            });
            
            table.addEventListener('touchend', function() {
                isScrolling = false;
            });
        });
    }
    
    // Initialize touch support
    addTouchSupport();
    
    // Product gallery functionality
    const mainImage = document.getElementById('main-product-image');
    const thumbnails = document.querySelectorAll('.thumbnail');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    
    let currentIndex = 0;
    const images = [
        'images/Group1.png',
        'images/1.png',
        'images/2.png',
        'images/3.png',
        'images/4.png'
    ];
    
    function updateImage(index) {
        if (mainImage) {
            mainImage.src = images[index];
            
            // Update thumbnails active state
            thumbnails.forEach(thumb => thumb.classList.remove('active'));
            thumbnails.forEach(thumb => {
                if (parseInt(thumb.dataset.index) === index) {
                    thumb.classList.add('active');
                }
            });
            
            // Update dots active state
            dots.forEach(dot => dot.classList.remove('active'));
            dots.forEach(dot => {
                if (parseInt(dot.dataset.index) === index) {
                    dot.classList.add('active');
                }
            });
            
            currentIndex = index;
        }
    }
    
    // Thumbnail click event - disabled to keep main image static
    // thumbnails.forEach(thumbnail => {
    //     thumbnail.addEventListener('click', function() {
    //         const index = parseInt(this.dataset.index);
    //         updateImage(index);
    //     });
    // });
    
    // Dots click event - disabled to keep main image static
    // dots.forEach(dot => {
    //     dot.addEventListener('click', function() {
    //         const index = parseInt(this.dataset.index);
    //         updateImage(index);
    //     });
    // });
    
    // Arrow navigation
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            currentIndex = (currentIndex - 1 + images.length) % images.length;
            updateImage(currentIndex);
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            currentIndex = (currentIndex + 1) % images.length;
            updateImage(currentIndex);
        });
    }
    
    // Subscription and Fragrance Selection
    const subscriptionRadios = document.querySelectorAll('input[name="subscription"]');
    const subscriptionOptions = document.querySelectorAll('.subscription-option');
    // Grab Add to Cart buttons early so visibility logic can run safely during initialization
    const addToCartSingle = document.querySelector('.btn-add-to-cart-single');
    const addToCartDouble = document.querySelector('.btn-add-to-cart-double');

    // Show the correct button based on current selection
    function updateAddToCartVisibility(selectedValue) {
        if (!addToCartSingle || !addToCartDouble) return;
        if (selectedValue === 'double') {
            addToCartSingle.classList.add('hidden');
            addToCartDouble.classList.remove('hidden');
        } else {
            addToCartDouble.classList.add('hidden');
            addToCartSingle.classList.remove('hidden');
        }
    }

    // Ensure order: Double Subscription row appears directly below Single Subscription row
    (function ensureRowOrder() {
        const section = document.querySelector('.subscription-section');
        if (!section) return;
        const singleRowRadio = section.querySelector('input[name="subscription"][value="single"]');
        const doubleRowRadio = section.querySelector('input[name="subscription"][value="double"]');
        const singleRow = singleRowRadio ? singleRowRadio.closest('.subscription-option') : null;
        const doubleRow = doubleRowRadio ? doubleRowRadio.closest('.subscription-option') : null;
        if (singleRow && doubleRow && doubleRow.previousElementSibling !== singleRow) {
            singleRow.insertAdjacentElement('afterend', doubleRow);
        }
    })();
    
    // Handle subscription option clicks
    function updatePanels(selectedValue) {
        // Remove active class from all subscription options
        document.querySelectorAll('.subscription-option').forEach(option => {
            option.classList.remove('active');
        });
        const selectedRadio = document.querySelector(`input[name="subscription"][value="${selectedValue}"]`);
        if (selectedRadio) {
            const selectedOption = selectedRadio.closest('.subscription-option');
            if (selectedOption) selectedOption.classList.add('active');
        }

        const singlePanel = document.querySelector('.single-panel');
        const doublePanel = document.querySelector('.double-panel');
        if (!singlePanel || !doublePanel) return;

        // Ensure panels are positioned right under their respective subscription rows
        const singleRowRadio = document.querySelector('input[name="subscription"][value="single"]');
        const doubleRowRadio = document.querySelector('input[name="subscription"][value="double"]');
        const singleRow = singleRowRadio ? singleRowRadio.closest('.subscription-option') : null;
        const doubleRow = doubleRowRadio ? doubleRowRadio.closest('.subscription-option') : null;

        if (selectedValue === 'double') {
            singlePanel.classList.add('hidden');
            singlePanel.style.display = 'none';
            doublePanel.classList.remove('hidden');
            doublePanel.style.display = 'block';
            if (doubleRow && doublePanel.previousElementSibling !== doubleRow) {
                doubleRow.insertAdjacentElement('afterend', doublePanel);
            }
            // Ensure the double Add to Cart button is immediately after the double panel
            if (typeof addToCartDouble !== 'undefined' && addToCartDouble && doublePanel.nextElementSibling !== addToCartDouble) {
                doublePanel.insertAdjacentElement('afterend', addToCartDouble);
            }
            // Smooth scroll with better mobile support
            setTimeout(() => {
                doublePanel.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'start',
                    inline: 'nearest'
                });
            }, 100);
        } else {
            doublePanel.classList.add('hidden');
            doublePanel.style.display = 'none';
            singlePanel.classList.remove('hidden');
            singlePanel.style.display = 'block';
            if (singleRow && singlePanel.previousElementSibling !== singleRow) {
                singleRow.insertAdjacentElement('afterend', singlePanel);
            }
            // Ensure the single Add to Cart button is immediately after the single panel
            if (typeof addToCartSingle !== 'undefined' && addToCartSingle && singlePanel.nextElementSibling !== addToCartSingle) {
                singlePanel.insertAdjacentElement('afterend', addToCartSingle);
            }
            // Smooth scroll with better mobile support
            setTimeout(() => {
                singlePanel.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'start',
                    inline: 'nearest'
                });
            }, 100);
        }
        // Ensure Add to Cart button visibility stays in sync
        if (typeof updateAddToCartVisibility === 'function') {
            updateAddToCartVisibility(selectedValue);
        }
    }

    subscriptionRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            updatePanels(this.value);
        });
    });

    // Make the entire subscription row clickable (not just the small radio/label)
    subscriptionOptions.forEach(option => {
        option.addEventListener('click', function() {
            const radio = this.querySelector('input[name="subscription"]');
            if (!radio) return;
            if (!radio.checked) radio.checked = true;
            updatePanels(radio.value);
            if (typeof updateAddToCartVisibility === 'function') {
                updateAddToCartVisibility(radio.value);
            }
        });
    });

    // Initialize panels and button visibility based on the pre-checked radio
    const initiallyCheckedPanels = document.querySelector('input[name="subscription"]:checked');
    if (initiallyCheckedPanels) {
        updatePanels(initiallyCheckedPanels.value);
        updateAddToCartVisibility(initiallyCheckedPanels.value);
    }
    
    // Handle fragrance option clicks per group
    function wireFragranceGroup(section) {
        const radios = section.querySelectorAll('input[type="radio"]');
        radios.forEach(radio => {
            radio.addEventListener('change', function() {
                // Remove active only within this fragrance section
                section.querySelectorAll('.fragrance-option').forEach(option => {
                    option.classList.remove('active');
                });
                const selectedOption = this.closest('.fragrance-option');
                if (selectedOption) selectedOption.classList.add('active');
            });
        });
    }

    document.querySelectorAll('.fragrance-section').forEach(section => wireFragranceGroup(section));
    
    // Add to Cart button functionality
    
    function handleAddToCart(e) {
            e.preventDefault();
            
            // Get selected options
            const selectedSubscription = document.querySelector('input[name="subscription"]:checked');
            if (!selectedSubscription) {
                alert('Please select a subscription type');
                return;
            }

            const subscriptionType = selectedSubscription.value;
            if (subscriptionType === 'double') {
                const f1 = document.querySelector('input[name="fragrance1"]:checked');
                const f2 = document.querySelector('input[name="fragrance2"]:checked');
                if (!f1 || !f2) {
                    alert('Please choose both fragrances');
                    return;
                }
                console.log(`Added to cart: ${subscriptionType} with ${f1.value} + ${f2.value}`);
                alert(`Added to cart: Double subscription with ${f1.value} & ${f2.value}`);
            } else {
                const selectedFragrance = document.querySelector('input[name="fragrance"]:checked');
                if (!selectedFragrance) {
                    alert('Please choose a fragrance');
                    return;
                }
                console.log(`Added to cart: ${subscriptionType} subscription with ${selectedFragrance.value} fragrance`);
                alert(`Added to cart: ${subscriptionType} subscription with ${selectedFragrance.value} fragrance`);
            }
    }

    if (addToCartSingle) addToCartSingle.addEventListener('click', handleAddToCart);
    if (addToCartDouble) addToCartDouble.addEventListener('click', handleAddToCart);

    // Show the correct button based on current selection
    function updateAddToCartVisibility(selectedValue) {
        if (!addToCartSingle || !addToCartDouble) return;
        if (selectedValue === 'double') {
            addToCartSingle.classList.add('hidden');
            addToCartDouble.classList.remove('hidden');
        } else {
            addToCartDouble.classList.add('hidden');
            addToCartSingle.classList.remove('hidden');
        }
    }

    subscriptionRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            updateAddToCartVisibility(this.value);
        });
    });

    const initiallyCheckedButton = document.querySelector('input[name="subscription"]:checked');
    if (initiallyCheckedButton) updateAddToCartVisibility(initiallyCheckedButton.value);
    
    // Accordion functionality
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const accordionItem = this.parentElement;
            const isActive = accordionItem.classList.contains('active');
            
            // Close all accordion items
            document.querySelectorAll('.accordion-item').forEach(item => {
                item.classList.remove('active');
                const icon = item.querySelector('.accordion-icon');
                if (icon) icon.textContent = '+';
            });
            
            // Open clicked accordion item if it was not active
            if (!isActive) {
                accordionItem.classList.add('active');
                const icon = accordionItem.querySelector('.accordion-icon');
                if (icon) icon.textContent = '-';
            }
        });
    });
    
    // Counter animation for stats section
    const counters = document.querySelectorAll('.counter');
    const counterSpeed = 200; // The lower the faster
    
    // Function to start counter animation when element is in viewport
    function startCounterWhenVisible() {
        const statsSection = document.querySelector('.stats-counter');
        if (!statsSection) return;
        
        const sectionPosition = statsSection.getBoundingClientRect().top;
        const screenPosition = window.innerHeight;
        
        if (sectionPosition < screenPosition) {
            counters.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-target'));
                const count = parseInt(counter.innerText);
                const increment = target / counterSpeed;
                
                if (count < target) {
                    counter.innerText = Math.ceil(count + increment);
                    setTimeout(startCounterWhenVisible, 1);
                } else {
                    counter.innerText = target;
                }
            });
        }
    }
    
    // Check if elements are in viewport on scroll
    window.addEventListener('scroll', startCounterWhenVisible);
    
    // Also check when page loads
    startCounterWhenVisible();
    
    // Responsive utilities
    function handleResize() {
        // Close mobile menu on resize if screen becomes larger
        if (window.innerWidth > 768 && mainNav && mainNav.classList.contains('active')) {
            mainNav.classList.remove('active');
            hamburgerMenu.classList.remove('active');
            body.classList.remove('nav-open');
            body.style.overflow = '';
        }
        
        // Reinitialize touch support on orientation change
        if (window.orientation !== undefined) {
            setTimeout(addTouchSupport, 100);
        }
    }
    
    // Listen for resize and orientation changes
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
    
    // Performance optimization: Throttle scroll events
    let ticking = false;
    function updateOnScroll() {
        startCounterWhenVisible();
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateOnScroll);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick);
    
    // Initialize responsive features
    handleResize();
});