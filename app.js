// Annapurna Setu - Enhanced AI-Powered Application JavaScript

// Application State
const AppState = {
    currentScreen: 'marketplace',
    cart: [],
    userPreferences: null,
    currentMealPlan: null,
    currentFilter: 'all',
    searchQuery: '',
    foodListings: []
};

// Sample Data with Real Images
const sampleProducts = [
    {id: 1, name: "Organic Tomatoes", price: 20, unit: "kg", farmer: "Ram Kisan Farm", category: "vegetables", image: "https://static.vecteezy.com/system/resources/thumbnails/026/745/550/small/of-tomato-isolated-on-white-background-photo.jpg", likes: 128, timePosted: "2 hours ago", isLiked: false},
    {id: 2, name: "Fresh Spinach", price: 15, unit: "bunch", farmer: "Green Valley Co-op", category: "vegetables", image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=400&fit=crop&auto=format", likes: 89, timePosted: "4 hours ago", isLiked: false},
    {id: 3, name: "Alphonso Mangoes", price: 80, unit: "kg", farmer: "Maharashtrian Growers", category: "fruits", image: "https://ucarecdn.com/f97b47b1-a8f9-4fde-baf4-fcd43a347d59/-/format/auto/-/preview/3000x3000/-/quality/lighter/shutterstock_206261176.jpg", likes: 234, timePosted: "6 hours ago", isLiked: true},
    {id: 4, name: "Organic Rice", price: 45, unit: "kg", farmer: "Punjab Organics", category: "grains", image: "https://media.istockphoto.com/id/872343048/photo/raw-rice-grain-and-dry-rice-plant-on-wooden-table.jpg?s=612x612&w=0&k=20&c=DgvRQtGlRoLh-lmqyjonFqDR-qNpXP5_UXVj8U1CL80=", likes: 156, timePosted: "8 hours ago", isLiked: false},
    {id: 5, name: "Fresh Milk", price: 35, unit: "L", farmer: "Local Dairy", category: "dairy", image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=400&fit=crop&auto=format", likes: 98, timePosted: "10 hours ago", isLiked: false},
    {id: 6, name: "Red Onions", price: 18, unit: "kg", farmer: "Nashik Farmers", category: "vegetables", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=400&fit=crop&auto=format", likes: 67, timePosted: "12 hours ago", isLiked: false},
    {id: 7, name: "Green Chilies", price: 25, unit: "kg", farmer: "Spice Garden", category: "vegetables", image: "https://images.unsplash.com/photo-1583248369069-9d91f1640fe6?w=400&h=400&fit=crop&auto=format", likes: 145, timePosted: "14 hours ago", isLiked: true},
    {id: 8, name: "Fresh Carrots", price: 22, unit: "kg", farmer: "Hill Station Farm", category: "vegetables", image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&h=400&fit=crop&auto=format", likes: 112, timePosted: "1 day ago", isLiked: false},
    {id: 9, name: "Basmati Rice", price: 65, unit: "kg", farmer: "Himalayan Grains", category: "grains", image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=400&fit=crop&auto=format", likes: 78, timePosted: "1 day ago", isLiked: false},
    {id: 10, name: "Fresh Bananas", price: 30, unit: "dozen", farmer: "Tropical Farms", category: "fruits", image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=400&fit=crop&auto=format", likes: 203, timePosted: "2 days ago", isLiked: false}
];

const sampleCommunityPosts = [
    {id: 1, description: "Homemade Kheer - 4 servings", location: "Bandra West", timePosted: "2 hours ago", image: "data:image/jpeg;base64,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", likes: 23},
    {id: 2, description: "Party leftover Samosas - 20 pieces", location: "Andheri East", timePosted: "4 hours ago", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200&h=200&fit=crop&auto=format", likes: 45},
    {id: 3, description: "Fresh Rotis - 10 pieces", location: "Powai", timePosted: "1 hour ago", image: "https://images.unsplash.com/photo-1565299543923-37dd37887442?w=200&h=200&fit=crop&auto=format", likes: 12},
    {id: 4, description: "Homemade Dal - 6 servings", location: "Malad", timePosted: "3 hours ago", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200&h=200&fit=crop&auto=format", likes: 34},
    {id: 5, description: "Vegetable Curry - 8 servings", location: "Borivali", timePosted: "5 hours ago", image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=200&h=200&fit=crop&auto=format", likes: 67},
    {id: 6, description: "Fresh Parathas - 12 pieces", location: "Kandivali", timePosted: "6 hours ago", image: "data:image/jpeg;base64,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", likes: 89}
];

// Gemini API Configuration
const GEMINI_CONFIG = {
    apiKey: 'AIzaSyDT_mBPI43YcHo8_XVnQOIEWdjwzkhJlzQ',
    endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent'
};

// Utility Functions
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
}

function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
}

function hideAllModals() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.classList.add('hidden');
    });
    document.body.style.overflow = 'auto';
}

function formatPrice(price, unit) {
    return `₹${price}/${unit}`;
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Navigation Functions
function switchScreen(screenName) {
    console.log('Switching to screen:', screenName);
    
    // Hide all modals first
    hideAllModals();
    
    // Update navigation buttons
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.screen === screenName) {
            btn.classList.add('active');
        }
    });
    
    // Update screens
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
        if (screen.id === screenName) {
            screen.classList.add('active');
        }
    });
    
    AppState.currentScreen = screenName;
    
    // Screen-specific initialization
    if (screenName === 'communitySharing') {
        renderCommunityGrid();
    } else if (screenName === 'marketplace') {
        renderProducts();
    }
}

// Marketplace Functions - Instagram Style
function renderProducts() {
    const filteredProducts = sampleProducts.filter(product => {
        const matchesFilter = AppState.currentFilter === 'all' || product.category === AppState.currentFilter;
        const matchesSearch = !AppState.searchQuery || 
            product.name.toLowerCase().includes(AppState.searchQuery.toLowerCase()) ||
            product.farmer.toLowerCase().includes(AppState.searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
    });
    
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-post" data-product-id="${product.id}">
            <div class="post-header">
                <div class="farmer-avatar">👨‍🌾</div>
                <div class="post-info">
                    <h3>${product.farmer}</h3>
                    <p>${product.timePosted}</p>
                </div>
            </div>
            <div class="post-image" data-product-id="${product.id}">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="post-actions">
                <div class="action-buttons">
                    <button class="action-btn like-btn ${product.isLiked ? 'liked' : ''}" data-product-id="${product.id}">
                        <i class="fas fa-heart"></i>
                    </button>
                    <button class="action-btn comment-btn" data-product-id="${product.id}">
                        <i class="fas fa-comment"></i>
                    </button>
                    <button class="action-btn share-btn">
                        <i class="fas fa-share"></i>
                    </button>
                </div>
                <div class="price-tag">${formatPrice(product.price, product.unit)}</div>
            </div>
            <div class="post-details">
                <div class="likes-count">${product.likes} likes</div>
                <p><strong>${product.farmer}</strong> ${product.name} - Fresh from our farm! 🌱</p>
                <p class="post-time">${product.timePosted}</p>
            </div>
        </div>
    `).join('');
}

function handleProductSearch() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        AppState.searchQuery = searchInput.value;
        console.log('Searching for:', AppState.searchQuery);
        renderProducts();
    }
}

function handleCategoryFilter(category) {
    console.log('Filter category:', category);
    AppState.currentFilter = category;
    
    // Update story items
    const storyItems = document.querySelectorAll('.story-item');
    storyItems.forEach(item => {
        item.classList.remove('active');
        if (item.dataset.category === category) {
            item.classList.add('active');
        }
    });
    
    renderProducts();
}

function toggleLike(productId) {
    const product = sampleProducts.find(p => p.id === parseInt(productId));
    if (product) {
        product.isLiked = !product.isLiked;
        product.likes += product.isLiked ? 1 : -1;
        
        // Update the UI
        renderProducts();
        
        showToast(product.isLiked ? 'Liked! ❤️' : 'Unliked');
    }
}

function showProductModal(productId) {
    const product = sampleProducts.find(p => p.id === parseInt(productId));
    if (!product) return;
    
    document.getElementById('modalProductName').textContent = product.name;
    document.getElementById('modalProductPrice').textContent = formatPrice(product.price, product.unit);
    document.getElementById('modalProductFarmer').textContent = product.farmer;
    document.getElementById('modalProductImage').src = product.image;
    document.getElementById('modalProductLikes').textContent = `${product.likes} likes`;
    document.getElementById('modalProductTime').textContent = product.timePosted;
    document.getElementById('quantityInput').value = 1;
    
    // Store product ID for cart addition
    const productModal = document.getElementById('productModal');
    productModal.dataset.productId = productId;
    
    showModal('productModal');
}

function addToCart(productId, quantity = 1) {
    const product = sampleProducts.find(p => p.id === parseInt(productId));
    if (!product) return;
    
    console.log('Adding to cart:', product.name, 'Quantity:', quantity);
    
    const existingItem = AppState.cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        AppState.cart.push({
            ...product,
            quantity: quantity
        });
    }
    
    updateCartCount();
    showToast(`${product.name} added to cart! 🛒`);
}

function updateCartCount() {
    const totalItems = AppState.cart.reduce((total, item) => total + item.quantity, 0);
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'block' : 'none';
    }
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (!cartItems || !cartTotal) return;
    
    if (AppState.cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: var(--color-text-secondary); padding: 2rem;">Your cart is empty</p>';
        cartTotal.textContent = '0';
        return;
    }
    
    cartItems.innerHTML = AppState.cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-details">Qty: ${item.quantity} ${item.unit} - ₹${item.price}/${item.unit}</div>
            </div>
            <div class="cart-item-actions">
                <span>₹${item.price * item.quantity}</span>
                <button class="remove-item-btn" data-item-id="${item.id}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
    
    const total = AppState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total;
}

function removeFromCart(itemId) {
    AppState.cart = AppState.cart.filter(item => item.id !== parseInt(itemId));
    updateCartCount();
    renderCart();
    showToast('Item removed from cart');
}

// AI Meal Planner Functions
async function generateAIMealPlan() {
    const familySize = document.getElementById('familySizeSelect').value;
    const healthGoal = document.getElementById('healthGoalSelect').value;
    
    const dietaryPrefs = [];
    if (document.getElementById('vegetarian').checked) dietaryPrefs.push('vegetarian');
    if (document.getElementById('vegan').checked) dietaryPrefs.push('vegan');
    if (document.getElementById('glutenFree').checked) dietaryPrefs.push('gluten-free');
    
    AppState.userPreferences = {
        familySize: parseInt(familySize),
        healthGoal,
        dietary: dietaryPrefs
    };
    
    showModal('loadingModal');
    const loadingText = document.getElementById('loadingText');
    if (loadingText) {
        loadingText.textContent = '🤖 AI is creating your personalized meal plan...';
    }
    
    try {
        const prompt = `Create a 7-day healthy Indian meal plan for ${familySize} people with dietary preferences: ${dietaryPrefs.join(', ')} and health goal: ${healthGoal}. 

Focus on seasonal Indian ingredients, traditional recipes, and nutritionally balanced meals. Each day should have breakfast, lunch, and dinner.

Return the response as a JSON object with this exact structure:
{
  "monday": {
    "breakfast": {"name": "Dish Name", "ingredients": ["ingredient1", "ingredient2"]},
    "lunch": {"name": "Dish Name", "ingredients": ["ingredient1", "ingredient2"]},
    "dinner": {"name": "Dish Name", "ingredients": ["ingredient1", "ingredient2"]}
  },
  "tuesday": { ... },
  "wednesday": { ... },
  "thursday": { ... },
  "friday": { ... },
  "saturday": { ... },
  "sunday": { ... }
}

Make sure all ingredients are commonly available in Indian markets and recipes are authentic Indian dishes.`;
        
        const response = await callGeminiAPI(prompt);
        const cleanResponse = response.replace(/```json\n?|\n?```/g, '').trim();
        AppState.currentMealPlan = JSON.parse(cleanResponse);
        
        renderMealCalendar();
        showMealPlanDisplay();
        showToast('🎉 AI meal plan generated successfully!');
        
    } catch (error) {
        console.error('Error generating meal plan:', error);
        showToast('Failed to generate meal plan. Using sample plan.');
        AppState.currentMealPlan = generateFallbackMealPlan();
        renderMealCalendar();
        showMealPlanDisplay();
    } finally {
        hideModal('loadingModal');
    }
}

function generateFallbackMealPlan() {
    return {
        monday: {
            breakfast: {name: "Masala Oats", ingredients: ["oats", "vegetables", "spices"]},
            lunch: {name: "Dal Chawal", ingredients: ["toor dal", "rice", "turmeric"]},
            dinner: {name: "Roti Sabzi", ingredients: ["wheat flour", "mixed vegetables"]}
        },
        tuesday: {
            breakfast: {name: "Poha", ingredients: ["flattened rice", "onions", "mustard seeds"]},
            lunch: {name: "Rajma Rice", ingredients: ["kidney beans", "rice", "tomatoes"]},
            dinner: {name: "Chapati Curry", ingredients: ["wheat flour", "seasonal vegetables"]}
        },
        wednesday: {
            breakfast: {name: "Idli Sambar", ingredients: ["idli batter", "sambar dal", "vegetables"]},
            lunch: {name: "Curd Rice", ingredients: ["rice", "yogurt", "curry leaves"]},
            dinner: {name: "Palak Paneer", ingredients: ["spinach", "paneer", "spices"]}
        },
        thursday: {
            breakfast: {name: "Aloo Paratha", ingredients: ["wheat flour", "potatoes", "ghee"]},
            lunch: {name: "Khichdi", ingredients: ["rice", "moong dal", "turmeric"]},
            dinner: {name: "Bhindi Masala", ingredients: ["okra", "onions", "tomatoes"]}
        },
        friday: {
            breakfast: {name: "Upma", ingredients: ["semolina", "vegetables", "mustard seeds"]},
            lunch: {name: "Vegetable Biryani", ingredients: ["rice", "mixed vegetables", "biryani spices"]},
            dinner: {name: "Dal Tadka", ingredients: ["mixed dal", "garlic", "cumin"]}
        },
        saturday: {
            breakfast: {name: "Besan Chilla", ingredients: ["gram flour", "vegetables", "spices"]},
            lunch: {name: "Pav Bhaji", ingredients: ["mixed vegetables", "pav bread", "butter"]},
            dinner: {name: "Aloo Gobi", ingredients: ["potatoes", "cauliflower", "spices"]}
        },
        sunday: {
            breakfast: {name: "Pancakes", ingredients: ["flour", "milk", "fruits"]},
            lunch: {name: "Chole Bhature", ingredients: ["chickpeas", "bhature flour", "spices"]},
            dinner: {name: "Methi Paratha", ingredients: ["wheat flour", "fenugreek leaves", "ghee"]}
        }
    };
}

function showMealPlanDisplay() {
    const preferencesCard = document.getElementById('preferencesCard');
    const mealPlanDisplay = document.getElementById('mealPlanDisplay');
    
    if (preferencesCard) preferencesCard.style.display = 'none';
    if (mealPlanDisplay) mealPlanDisplay.style.display = 'block';
}

function renderMealCalendar() {
    if (!AppState.currentMealPlan) return;
    
    const mealCalendar = document.getElementById('mealCalendar');
    if (!mealCalendar) return;
    
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
    const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    
    mealCalendar.innerHTML = days.map((day, index) => `
        <div class="day-column">
            <div class="day-header">${dayNames[index]}</div>
            <div class="meal-card" data-day="${day}" data-meal="breakfast">
                <div class="meal-type">Breakfast</div>
                <div class="meal-name">${AppState.currentMealPlan[day]?.breakfast?.name || 'Not planned'}</div>
            </div>
            <div class="meal-card" data-day="${day}" data-meal="lunch">
                <div class="meal-type">Lunch</div>
                <div class="meal-name">${AppState.currentMealPlan[day]?.lunch?.name || 'Not planned'}</div>
            </div>
            <div class="meal-card" data-day="${day}" data-meal="dinner">
                <div class="meal-type">Dinner</div>
                <div class="meal-name">${AppState.currentMealPlan[day]?.dinner?.name || 'Not planned'}</div>
            </div>
        </div>
    `).join('');
}

function generateShoppingList() {
    if (!AppState.currentMealPlan) {
        showToast('Please generate a meal plan first!');
        return;
    }
    
    const allIngredients = [];
    const days = Object.keys(AppState.currentMealPlan);
    
    days.forEach(day => {
        const meals = AppState.currentMealPlan[day];
        Object.values(meals).forEach(meal => {
            if (meal.ingredients) {
                allIngredients.push(...meal.ingredients);
            }
        });
    });
    
    // Remove duplicates and find matching products
    const uniqueIngredients = [...new Set(allIngredients)];
    const matchingProducts = sampleProducts.filter(product => 
        uniqueIngredients.some(ingredient => 
            product.name.toLowerCase().includes(ingredient.toLowerCase()) ||
            ingredient.toLowerCase().includes(product.name.toLowerCase().split(' ')[0])
        )
    );
    
    // Add matching products to cart
    let addedCount = 0;
    matchingProducts.forEach(product => {
        const existingItem = AppState.cart.find(item => item.id === product.id);
        if (!existingItem) {
            AppState.cart.push({
                ...product,
                quantity: 1
            });
            addedCount++;
        }
    });
    
    updateCartCount();
    showToast(`🛒 Added ${addedCount} items to your cart for the weekly meal plan!`);
    
    // Switch to marketplace to show added items
    switchScreen('marketplace');
}

// Enhanced Leftover Genius Functions
async function getRecipeSuggestions() {
    const leftoverInput = document.getElementById('leftoverInput');
    if (!leftoverInput) return;
    
    const ingredients = leftoverInput.value.trim();
    if (!ingredients) {
        showToast('Please enter some leftover ingredients first! 🥘');
        return;
    }
    
    showModal('loadingModal');
    const loadingText = document.getElementById('loadingText');
    if (loadingText) {
        loadingText.textContent = '🤖 AI is creating delicious recipes from your leftovers...';
    }
    
    try {
        const prompt = `Create 3 simple, healthy Indian recipes using these leftover ingredients: ${ingredients}. 

Focus on creative and tasty combinations that reduce food waste and use common Indian cooking methods and spices. Make recipes that are practical for home cooking.

Return the response as a JSON array like this:
[
  {
    "name": "Recipe Name",
    "cookingTime": "30 minutes",
    "difficulty": "Easy",
    "description": "Brief description of the dish",
    "ingredients": ["ingredient1", "ingredient2", "..."],
    "instructions": ["Step 1: ...", "Step 2: ...", "..."]
  }
]

Ensure all recipes are authentic Indian style and use the provided leftover ingredients creatively.`;
        
        const response = await callGeminiAPI(prompt);
        const cleanResponse = response.replace(/```json\n?|\n?```/g, '').trim();
        const recipes = JSON.parse(cleanResponse);
        
        renderRecipeSuggestions(recipes);
        showToast('🎉 AI recipe suggestions ready!');
        
    } catch (error) {
        console.error('Error creating recipes:', error);
        showToast('Failed to create recipes. Showing sample recipes.');
        renderRecipeSuggestions(getFallbackRecipes(ingredients));
    } finally {
        hideModal('loadingModal');
    }
}

function getFallbackRecipes(ingredients) {
    return [
        {
            name: "Leftover Magic Fried Rice",
            cookingTime: "20 minutes",
            difficulty: "Easy",
            description: "Transform your leftovers into delicious Indo-Chinese style fried rice",
            ingredients: ["leftover rice", "mixed vegetables", "soy sauce", "garlic", "ginger", "oil"],
            instructions: [
                "Heat oil in a large pan or wok",
                "Add minced garlic and ginger, sauté for 30 seconds",
                "Add leftover vegetables and stir-fry for 3-4 minutes",
                "Add cold leftover rice, breaking up any clumps",
                "Season with soy sauce, salt, and pepper",
                "Toss everything together and cook for 5 minutes",
                "Garnish with spring onions and serve hot"
            ]
        },
        {
            name: "Leftover Veggie Curry",
            cookingTime: "25 minutes",
            difficulty: "Medium",
            description: "A hearty curry that gives new life to your leftover vegetables",
            ingredients: ["leftover vegetables", "onions", "tomatoes", "ginger-garlic paste", "curry spices", "coconut milk"],
            instructions: [
                "Heat oil in a heavy-bottomed pan",
                "Add cumin seeds and let them splutter",
                "Sauté onions until golden brown",
                "Add ginger-garlic paste and cook for 1 minute",
                "Add tomatoes and cook until soft and mushy",
                "Add curry powder, turmeric, and red chili powder",
                "Add leftover vegetables and mix well",
                "Pour in coconut milk and simmer for 10 minutes",
                "Garnish with coriander and serve with rice or bread"
            ]
        },
        {
            name: "Leftover Stuffed Paratha",
            cookingTime: "30 minutes",
            difficulty: "Medium",
            description: "Crispy parathas stuffed with spiced leftover vegetables",
            ingredients: ["leftover vegetables", "wheat flour", "spices", "ghee", "onions", "green chilies"],
            instructions: [
                "Mash leftover vegetables and mix with chopped onions and green chilies",
                "Add garam masala, salt, and coriander leaves to the vegetable mixture",
                "Make soft dough with wheat flour, salt, and water",
                "Roll out the dough, place filling in center, and seal edges",
                "Roll gently to flatten the stuffed dough",
                "Cook on a hot tawa with ghee until golden brown on both sides",
                "Serve hot with yogurt and pickle"
            ]
        }
    ];
}

function renderRecipeSuggestions(recipes) {
    const recipeSuggestions = document.getElementById('recipeSuggestions');
    if (!recipeSuggestions) return;
    
    // Store recipes in dataset for modal display
    recipeSuggestions.dataset.recipes = JSON.stringify(recipes);
    
    recipeSuggestions.innerHTML = recipes.map((recipe, index) => `
        <div class="recipe-card" data-recipe-index="${index}">
            <div class="recipe-header">
                <h3 class="recipe-name">${recipe.name}</h3>
            </div>
            <div class="recipe-meta">
                <span><i class="fas fa-clock"></i> ${recipe.cookingTime}</span>
                <span><i class="fas fa-chart-bar"></i> ${recipe.difficulty}</span>
            </div>
            <div class="recipe-description">${recipe.description}</div>
        </div>
    `).join('');
}

function showRecipeDetail(recipeIndex) {
    const recipeSuggestions = document.getElementById('recipeSuggestions');
    if (!recipeSuggestions) return;
    
    const recipes = JSON.parse(recipeSuggestions.dataset.recipes || '[]');
    const recipe = recipes[recipeIndex];
    
    if (!recipe) return;
    
    document.getElementById('recipeModalTitle').textContent = recipe.name;
    document.getElementById('recipeModalBody').innerHTML = `
        <div class="recipe-meta">
            <span><i class="fas fa-clock"></i> ${recipe.cookingTime}</span>
            <span><i class="fas fa-chart-bar"></i> ${recipe.difficulty}</span>
        </div>
        <p class="recipe-description">${recipe.description}</p>
        <div class="recipe-ingredients">
            <h4>Ingredients:</h4>
            <ul>
                ${recipe.ingredients.map(ingredient => `<li>${ingredient}</li>`).join('')}
            </ul>
        </div>
        <div class="recipe-instructions">
            <h4>Instructions:</h4>
            <ol>
                ${recipe.instructions.map(step => `<li>${step}</li>`).join('')}
            </ol>
        </div>
    `;
    
    showModal('recipeModal');
}

// Community Sharing Functions
function switchTab(tabName) {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.tab === tabName) {
            btn.classList.add('active');
        }
    });
    
    tabContents.forEach(content => {
        content.classList.remove('active');
        if (content.id === `${tabName}Tab`) {
            content.classList.add('active');
        }
    });
}

function renderCommunityGrid() {
    const communityGrid = document.getElementById('communityGrid');
    if (!communityGrid) return;
    
    const allPosts = [...sampleCommunityPosts, ...AppState.foodListings];
    
    communityGrid.innerHTML = allPosts.map(post => `
        <div class="community-post" data-post-id="${post.id}">
            <img src="${post.image}" alt="${post.description}" loading="lazy">
            <div class="post-overlay">
                <div>${post.description}</div>
                <div class="post-location">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${post.location}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function handleShareFood(formData) {
    const newListing = {
        id: Date.now(),
        description: formData.get('foodDescription'),
        location: formData.get('pickupLocation'),
        timePosted: 'Just now',
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=200&h=200&fit=crop&auto=format',
        likes: 0
    };
    
    AppState.foodListings.push(newListing);
    renderCommunityGrid();
    
    const shareFoodForm = document.getElementById('shareFoodForm');
    if (shareFoodForm) {
        shareFoodForm.reset();
    }
    
    switchTab('browse');
    showToast('🎉 Food shared successfully with the community!');
}

// API Functions
async function callGeminiAPI(prompt) {
    const response = await fetch(`${GEMINI_CONFIG.endpoint}?key=${GEMINI_CONFIG.apiKey}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            contents: [{
                parts: [{
                    text: prompt
                }]
            }],
            generationConfig: {
                temperature: 0.7,
                topK: 40,
                topP: 0.95,
                maxOutputTokens: 2048
            }
        })
    });
    
    if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`);
    }
    
    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
}

// Toast Notification Function
function showToast(message) {
    // Remove existing toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    // Create new toast
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.cssText = `
        position: fixed;
        top: 80px;
        left: 50%;
        transform: translateX(-50%);
        background-color: var(--color-primary);
        color: var(--color-btn-primary-text);
        padding: 12px 24px;
        border-radius: var(--radius-lg);
        font-size: var(--font-size-sm);
        font-weight: var(--font-weight-medium);
        box-shadow: var(--shadow-lg);
        z-index: 300;
        animation: slideDown 0.3s ease-out;
        max-width: calc(100vw - 32px);
        text-align: center;
    `;
    
    toast.textContent = message;
    document.body.appendChild(toast);
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideDown {
            from { opacity: 0; transform: translateX(-50%) translateY(-20px); }
            to { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
    `;
    document.head.appendChild(style);
    
    // Remove toast after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'slideDown 0.3s ease-out reverse';
        setTimeout(() => {
            toast.remove();
            style.remove();
        }, 300);
    }, 3000);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Annapurna Setu app initializing...');
    
    // Navigation - Fixed event handling
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const screenName = this.dataset.screen;
            console.log('Navigation button clicked:', screenName);
            switchScreen(screenName);
        });
    });
    
    // AI Call Button in Header
    const aiCallBtn = document.getElementById('aiCallBtn');
    if (aiCallBtn) {
        aiCallBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            showToast('🤖 AI Assistant coming soon! This will provide personalized farming advice.');
        });
    }
    
    // Search functionality - Fixed
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(handleProductSearch, 300));
        searchInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                handleProductSearch();
            }
        });
    }
    
    // Story/Category filters - Fixed
    document.addEventListener('click', function(e) {
        if (e.target.closest('.story-item')) {
            e.preventDefault();
            e.stopPropagation();
            const category = e.target.closest('.story-item').dataset.category;
            console.log('Story category clicked:', category);
            handleCategoryFilter(category);
            return;
        }
    });
    
    // Product and UI interactions - Fixed and organized
    document.addEventListener('click', function(e) {
        // Handle like button clicks
        if (e.target.closest('.like-btn')) {
            e.preventDefault();
            e.stopPropagation();
            const productId = e.target.closest('.like-btn').dataset.productId;
            console.log('Like button clicked:', productId);
            toggleLike(productId);
            return;
        }
        
        // Handle comment button clicks (show product modal)
        if (e.target.closest('.comment-btn')) {
            e.preventDefault();
            e.stopPropagation();
            const productId = e.target.closest('.comment-btn').dataset.productId;
            console.log('Comment button clicked:', productId);
            showProductModal(productId);
            return;
        }
        
        // Handle share button clicks
        if (e.target.closest('.share-btn')) {
            e.preventDefault();
            e.stopPropagation();
            showToast('Share feature coming soon! 📤');
            return;
        }
        
        // Handle product image clicks
        if (e.target.closest('.post-image') && !e.target.closest('.action-btn')) {
            e.preventDefault();
            e.stopPropagation();
            const productId = e.target.closest('.post-image').dataset.productId;
            console.log('Product image clicked:', productId);
            showProductModal(productId);
            return;
        }
        
        // Handle cart item removal
        if (e.target.closest('.remove-item-btn')) {
            e.preventDefault();
            e.stopPropagation();
            const itemId = e.target.closest('.remove-item-btn').dataset.itemId;
            removeFromCart(itemId);
            return;
        }
        
        // Handle tab switching
        if (e.target.classList.contains('tab-btn')) {
            e.preventDefault();
            e.stopPropagation();
            const tabName = e.target.dataset.tab;
            console.log('Tab clicked:', tabName);
            switchTab(tabName);
            return;
        }
        
        // Handle recipe card clicks
        if (e.target.closest('.recipe-card')) {
            e.preventDefault();
            e.stopPropagation();
            const recipeIndex = e.target.closest('.recipe-card').dataset.recipeIndex;
            if (recipeIndex !== undefined) {
                console.log('Recipe card clicked:', recipeIndex);
                showRecipeDetail(parseInt(recipeIndex));
            }
            return;
        }
        
        // Handle modal close buttons
        if (e.target.classList.contains('modal-close') || e.target.closest('.modal-close')) {
            e.preventDefault();
            e.stopPropagation();
            hideAllModals();
            return;
        }
        
        // Handle modal backdrop click
        if (e.target.classList.contains('modal')) {
            e.preventDefault();
            e.stopPropagation();
            hideAllModals();
            return;
        }
    });
    
    // Cart functionality
    const cartBtn = document.getElementById('cartBtn');
    if (cartBtn) {
        cartBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            renderCart();
            showModal('cartModal');
        });
    }
    
    // Product Modal quantity controls
    const increaseQty = document.getElementById('increaseQty');
    if (increaseQty) {
        increaseQty.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const input = document.getElementById('quantityInput');
            input.value = parseInt(input.value) + 1;
        });
    }
    
    const decreaseQty = document.getElementById('decreaseQty');
    if (decreaseQty) {
        decreaseQty.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const input = document.getElementById('quantityInput');
            if (parseInt(input.value) > 1) {
                input.value = parseInt(input.value) - 1;
            }
        });
    }
    
    const addToCartModal = document.getElementById('addToCartModal');
    if (addToCartModal) {
        addToCartModal.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const productModal = document.getElementById('productModal');
            const productId = productModal.dataset.productId;
            const quantityInput = document.getElementById('quantityInput');
            const quantity = parseInt(quantityInput.value);
            addToCart(productId, quantity);
            hideModal('productModal');
        });
    }
    
    // Checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            showToast('🛒 Checkout functionality coming soon!');
        });
    }
    
    // AI Meal Planner
    const generateAIPlanBtn = document.getElementById('generateAIPlanBtn');
    if (generateAIPlanBtn) {
        generateAIPlanBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            generateAIMealPlan();
        });
    }
    
    const generateShoppingListBtn = document.getElementById('generateShoppingListBtn');
    if (generateShoppingListBtn) {
        generateShoppingListBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            generateShoppingList();
        });
    }
    
    const regeneratePlanBtn = document.getElementById('regeneratePlanBtn');
    if (regeneratePlanBtn) {
        regeneratePlanBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            generateAIMealPlan();
        });
    }
    
    // Leftover Genius
    const getRecipeSuggestionsBtn = document.getElementById('getRecipeSuggestionsBtn');
    if (getRecipeSuggestionsBtn) {
        getRecipeSuggestionsBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            getRecipeSuggestions();
        });
    }
    
    // Community Sharing Form
    const shareFoodForm = document.getElementById('shareFoodForm');
    if (shareFoodForm) {
        shareFoodForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(e.target);
            handleShareFood(formData);
        });
    }
    
    // Initialize app
    renderProducts();
    renderCommunityGrid();
    updateCartCount();
    
    // Set default datetime for food sharing
    const availableUntil = document.getElementById('availableUntil');
    if (availableUntil) {
        const now = new Date();
        now.setHours(now.getHours() + 6);
        availableUntil.value = now.toISOString().slice(0, 16);
    }
    
    console.log('✅ Annapurna Setu app initialized successfully!');
    showToast('🌾 Welcome to Annapurna Setu! Connecting farmers and communities.');
});