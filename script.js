console.log('Script to kaj kore haha');


// Global variables for data store

let allPlants = [];
let categories = [];
let cart = [];
let currentCategory = 'all';

// DOM load
const loadingState = document.getElementById('loading-state');
const mainContent = document.getElementById('main-content');
const categoriesList = document.getElementById('categories-list');
const treesGrid = document.getElementById('trees-grid');
const noResults = document.getElementById('no-results');
const cartItems = document.getElementById('cart-items');
const emptyCart = document.getElementById('empty-cart');
const totalPrice = document.getElementById('total-price');
const checkoutBtn = document.getElementById('checkout-btn');
const treeModal = document.getElementById('tree-modal');
const modalImage = document.getElementById('modal-image');
const modalTitle = document.getElementById('modal-title');
const modalDescription = document.getElementById('modal-description');
const modalPrice = document.getElementById('modal-price');
const modalAddToCart = document.getElementById('modal-add-to-cart');
const modalClose = document.getElementById('modal-close');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
   initializePage();
   setupEventListeners();
});

// starting page data
async function initializePage() {
   try {
       // Load categories and plants simultaneously
       await Promise.all([
           loadCategories(),
           loadAllPlants()
       ]);
       
       // Hide loading state and show content
       loadingState.classList.add('hidden');
       mainContent.classList.remove('hidden');
       
   } catch (error) {
       console.error('Error initializing page:', error);
       loadingState.innerHTML = '<p class="text-red-600">Error loading data. Please refresh the page.</p>';
   }
}

// Load categories from API
async function loadCategories() {
   try {
       const response = await fetch('https://openapi.programming-hero.com/api/categories');
       const data = await response.json();
       
       if (data.status) {
           categories = data.categories;
           renderCategories();
       }
   } catch (error) {
       console.error('Error loading categories:', error);
   }
}

// Load all plants from API
async function loadAllPlants() {
   try {
       const response = await fetch('https://openapi.programming-hero.com/api/plants');
       const data = await response.json();
       
       if (data.status) {
           allPlants = data.plants;
           renderTrees(allPlants);
       }
   } catch (error) {
       console.error('Error loading plants:', error);
   }
}


// Load plants by category
async function loadPlantsByCategory(categoryId) {
   try {
       treesGrid.innerHTML = '<div class="col-span-full text-center py-8"><div class="loading loading-spinner loading-lg text-green-600"></div></div>';
       
       const response = await fetch(`https://openapi.programming-hero.com/api/category/${categoryId}`);
       const data = await response.json();
       
       if (data.status && data.plants) {
           renderTrees(data.plants);
       } else {
           treesGrid.innerHTML = '';
           noResults.classList.remove('hidden');
       }
   } catch (error) {
       console.error('Error loading category plants:', error);
       treesGrid.innerHTML = '<div class="col-span-full text-center py-8 text-red-600">Error loading plants</div>';
   }
}

// Render categories
function renderCategories() {
   // Keep the All Trees button and add dynamic categories
   const categoryButtons = categories.map(category => `
       <li>
           <button class="w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-green-100 text-gray-800 font-medium category-btn transition-colors" 
                   data-category="${category.id}" 
                   data-category-name="${category.category_name}">
               ${category.category_name}
           </button>
       </li>
   `).join('');
   
   // Find the "All Trees" button and add categories after it
   const allTreesButton = document.getElementById('category-all');
   allTreesButton.insertAdjacentHTML('afterend', categoryButtons);
}

// Render trees
function renderTrees(plants) {
   noResults.classList.add('hidden');
   
   if (!plants || plants.length === 0) {
       treesGrid.innerHTML = '';
       noResults.classList.remove('hidden');
       return;
   }
   
   treesGrid.innerHTML = plants.map(plant => `
       <div class="tree-card bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer" 
            data-tree-id="${plant.id}">
           <img class="tree-image w-full h-48 object-cover" src="${plant.image}" alt="${plant.name}">
           <div class="p-4">
               <h4 class="tree-name text-lg font-semibold text-gray-800 mb-2 hover:text-green-600 transition-colors" 
                   data-tree-id="${plant.id}">
                   ${plant.name}
               </h4>
               <p class="tree-description text-sm text-gray-600 mb-3 line-clamp-2">
                   ${plant.description}
               </p>
               <div class="flex justify-between items-center">
                   <span class="tree-category text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full">
                       ${plant.category}
                   </span>
                   <span class="tree-price text-lg font-bold text-green-600">৳${plant.price}</span>
               </div>
               <button class="add-to-cart-btn w-full mt-3 bg-green-600 text-white py-2 rounded-lg font-medium hover:bg-green-700 transition-colors" 
                       data-plant-id="${plant.id}">
                   Add to Cart
               </button>
           </div>
       </div>
   `).join('');
}

// Add item to cart WITH ALERT
function addToCart(plant) {
   console.log('Adding to cart:', plant); //consol log for checkin 
   
   const existingItem = cart.find(item => item.id === plant.id);
   
   if (existingItem) {
       existingItem.quantity += 1;
       console.log('Updated quantity for existing item:', existingItem); //consol log for checkin 
       alert(`${plant.name} quantity increased! Now you have ${existingItem.quantity} in cart.`);
   } else {
       cart.push({ ...plant, quantity: 1 });
       console.log('Added new item to cart:', { ...plant, quantity: 1 }); //consol log for checkin 
       alert(`${plant.name} has been added to your cart!`);
   }
   
   updateCart();
}

// Find plant by ID
function findPlantById(plantId) {
   return allPlants.find(plant => plant.id == plantId);
}

// Remove item from cart
function removeFromCart(plantId) {
   const removedItem = cart.find(item => item.id == plantId);
   cart = cart.filter(item => item.id != plantId);
   updateCart();
   
   if (removedItem) {
       alert(`${removedItem.name} removed from cart!`);
   }
}

// Update cart display
function updateCart() {
   console.log('Updating cart:', cart); //consol log for checkin 
   
   if (cart.length === 0) {
       cartItems.innerHTML = '<div id="empty-cart" class="text-center py-8"><p class="text-gray-500">Your cart is empty</p></div>';
       checkoutBtn.disabled = true;
       totalPrice.textContent = '৳0';
       return;
   }
   
   const cartHTML = cart.map(item => `
       <div class="cart-item flex justify-between items-center py-2 border-b border-gray-100" data-item-id="${item.id}">
           <div class="flex-1">
               <h5 class="item-name text-sm font-medium text-gray-800">${item.name}</h5>
               <p class="item-price text-xs text-gray-600">৳${item.price}</p>
               <span class="item-quantity text-xs text-gray-500">× ${item.quantity}</span>
           </div>
           <button class="remove-item text-red-500 hover:text-red-700 ml-2" data-plant-id="${item.id}">❌</button>
       </div>
   `).join('');
   
   cartItems.innerHTML = cartHTML;
   
   // Calculate total
   const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
   totalPrice.textContent = `৳${total}`;
   
   checkoutBtn.disabled = false;
}

// Show plant details in modal - FIXED VERSION
function showPlantDetails(plantId) {
   console.log('Showing plant details for ID:', plantId); //consol log for checkin 
   
   // Find plant in allPlants array first
   const plant = findPlantById(parseInt(plantId));
   
   if (plant) {
       console.log('Found plant:', plant); //consol log for checkin 
       
       modalImage.src = plant.image;
       modalImage.alt = plant.name;
       modalTitle.textContent = plant.name;
       modalDescription.textContent = plant.description;
       modalPrice.textContent = `৳${plant.price}`;
       
       // Store plant ID for add to cart
       modalAddToCart.setAttribute('data-plant-id', plant.id);
       
       // Show modal using DaisyUI classes
       treeModal.classList.add('modal-open');
       
       console.log('Modal should be visible now'); //consol log for checkin 
   } else {
       console.error('Plant not found for ID:', plantId);
       alert('Plant details not found!');
   }
}

// Setup event listeners - FIXED VERSION
function setupEventListeners() {
   // Mobile menu toggle
   if (mobileMenuBtn && mobileMenu) {
       mobileMenuBtn.addEventListener('click', function() {
           mobileMenu.classList.toggle('hidden');
       });
   }
   
   // Category buttons
   document.addEventListener('click', function(e) {
       if (e.target.classList.contains('category-btn')) {
           // Update active state
           document.querySelectorAll('.category-btn').forEach(btn => {
               btn.classList.remove('bg-green-600', 'text-white', 'active');
               btn.classList.add('text-gray-800');
               btn.classList.remove('bg-gray-100');
           });
           
           e.target.classList.remove('text-gray-800');
           e.target.classList.add('bg-green-600', 'text-white', 'active');
           
           // Load plants by category
           const categoryId = e.target.getAttribute('data-category');
           currentCategory = categoryId;
           
           if (categoryId === 'all') {
               renderTrees(allPlants);
           } else {
               loadPlantsByCategory(categoryId);
           }
       }
   });
   
   // Tree card and tree name clicks (show modal) - FIXED
   document.addEventListener('click', function(e) {
       console.log('Click detected on:', e.target); //consol log for checkin 
       
       // Check if clicked on tree name
       if (e.target.classList.contains('tree-name')) {
           console.log('Clicked on tree name'); // console log 
           const plantId = e.target.getAttribute('data-tree-id');
           console.log('Plant ID from tree name:', plantId); // consol log
           if (plantId) {
               showPlantDetails(plantId);
           }
           return;
       }
       
       // Check if clicked anywhere on tree card but not on add to cart button
       const treeCard = e.target.closest('.tree-card');
       if (treeCard && !e.target.classList.contains('add-to-cart-btn')) {
           console.log('Clicked on tree card'); // condsole log
           const plantId = treeCard.getAttribute('data-tree-id');
           console.log('Plant ID from tree card:', plantId); // console log
           if (plantId) {
               showPlantDetails(plantId);
           }
       }
   });
   
   // Add to cart buttons
   document.addEventListener('click', function(e) {
       if (e.target.classList.contains('add-to-cart-btn')) {
           console.log('Add to cart button clicked'); //consol log for checkin 
           
           const plantId = e.target.getAttribute('data-plant-id');
           console.log('Plant ID:', plantId); //consol log for checkin 
           
           if (plantId) {
               const plant = findPlantById(parseInt(plantId));
               console.log('Found plant:', plant); //consol log for checkin 
               
               if (plant) {
                   addToCart(plant);
               } else {
                   console.error('Plant not found for ID:', plantId);
                   alert('Plant not found!');
               }
           } else {
               console.error('No plant ID found on button');
               alert('Error: No plant ID found!');
           }
       }
   });

   modalAddToCart.addEventListener('click', function() {
       const plantId = this.getAttribute('data-plant-id');
       if (plantId) {
           const plant = findPlantById(parseInt(plantId));
           if (plant) {
               addToCart(plant);
               treeModal.classList.remove('modal-open');
           }
       }
   });
   
  
   document.addEventListener('click', function(e) {
       if (e.target.classList.contains('remove-item')) {
           const plantId = parseInt(e.target.getAttribute('data-plant-id'));
           removeFromCart(plantId);
       }
   });
   
  
   modalClose.addEventListener('click', function() {
       treeModal.classList.remove('modal-open');
   });
   

   treeModal.addEventListener('click', function(e) {
       if (e.target === treeModal) {
           treeModal.classList.remove('modal-open');
       }
   });
   
   
   document.addEventListener('keydown', function(e) {
       if (e.key === 'Escape' && treeModal.classList.contains('modal-open')) {
           treeModal.classList.remove('modal-open');
       }
   });
   
 
   checkoutBtn.addEventListener('click', function() {
       if (cart.length > 0) {
           const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
           alert(`Checkout functionality would be implemented here.\nTotal: ৳${total}\nItems: ${cart.length}`);
       }
   });
}


function handleResize() {
   
   const width = window.innerWidth;
   
}


window.addEventListener('resize', handleResize);


function initializeNavigation() {
   
   const navLinks = document.querySelectorAll('#nav-about, #nav-gallery, #nav-plant-tree, #mobile-nav-about, #mobile-nav-gallery, #mobile-nav-plant-tree');
   
   navLinks.forEach(link => {
       link.addEventListener('click', function(e) {
           e.preventDefault();
           
           // Get the target section ID from href
           const targetId = this.getAttribute('href').substring(1);
           let targetSection;
           
          
           switch(targetId) {
               case 'about':
                   targetSection = document.getElementById('about-campaign-section');
                   break;
               case 'gallery':
                   targetSection = document.getElementById('trees-section');
                   break;
               case 'plant-tree':
                   targetSection = document.getElementById('plant-tree-form-section');
                   break;
               default:
                   targetSection = document.getElementById(targetId);
           }
           
           if (targetSection) {
               // Smooth scroll 
               targetSection.scrollIntoView({
                   behavior: 'smooth',
                   block: 'start'
               });
               
          
               const mobileMenu = document.getElementById('mobile-menu');
               if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                   mobileMenu.classList.add('hidden');
               }
           }
       });
   });
   

   const navbarCtaBtn = document.getElementById('navbar-cta-btn');
   if (navbarCtaBtn) {
       navbarCtaBtn.addEventListener('click', function(e) {
           e.preventDefault();
           const plantTreeSection = document.getElementById('plant-tree-form-section');
           if (plantTreeSection) {
               plantTreeSection.scrollIntoView({
                   behavior: 'smooth',
                   block: 'start'
               });
           }
       });
   }
   
   
   const heroCtaBtn = document.getElementById('hero-cta-btn');
   if (heroCtaBtn) {
       heroCtaBtn.addEventListener('click', function(e) {
           e.preventDefault();
           const treesSection = document.getElementById('trees-section');
           if (treesSection) {
               treesSection.scrollIntoView({
                   behavior: 'smooth',
                   block: 'start'
               });
           }
       });
   }
}


document.addEventListener('DOMContentLoaded', function() {
   initializeNavigation();
});