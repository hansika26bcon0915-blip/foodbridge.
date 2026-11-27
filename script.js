/**
 * FOOD BRIDGE - Universal Multi-Page Script
 * Shared across all 6 pages:
 * 1. index.html (Home)
 * 2. explore-food.html (Explore Food Marketplace)
 * 3. donate-food.html (Donate Food)
 * 4. ngo-register.html (Join as NGO)
 * 5. impact.html (Our Impact Dashboard)
 * 6. contact.html (Contact & FAQ)
 */

(function () {
  'use strict';

  // LocalStorage Keys
  const STORAGE_KEY = 'foodbridge_listings_data_v2';
  const NGO_STORAGE_KEY = 'foodbridge_ngo_registrations';
  const CONTACT_STORAGE_KEY = 'foodbridge_contact_messages';

  // Seed default demonstration food listings for Jaipur locations
  const DEFAULT_LISTINGS = [
    {
      id: 'fb-101',
      title: 'Paneer Lababdar & Fresh Phulkas',
      restaurant: 'Royal Jaipur Thali Lounge',
      category: 'Indian Meals',
      quantity: '45 Servings (approx. 18 kg)',
      location: 'Malviya Nagar',
      address: 'Plot 42, Gaurav Tower Road, Malviya Nagar, Jaipur',
      prepTime: 'Today, 2:30 PM (Lunch Buffet Close)',
      deadline: 'Today before 6:30 PM',
      phone: '+91 98290 12345',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
      description: 'Pristine untouched lunch buffet surplus. Rich cottage cheese in tomato cashew gravy with 90 whole wheat phulkas packed in food-grade thermal containers. Vegetarian certified.',
      status: 'Available',
      claimedBy: null
    },
    {
      id: 'fb-102',
      title: 'Artisan Multigrain Loaves & Dinner Rolls',
      restaurant: 'The French Crust Bakery',
      category: 'Bakery & Bread',
      quantity: '38 Fresh Loaves & 60 Rolls',
      location: 'Vaishali Nagar',
      address: 'Ground Floor, Queens Road, Vaishali Nagar, Jaipur',
      prepTime: 'Today, 11:00 AM Daily Bake',
      deadline: 'Today before 9:00 PM',
      phone: '+91 94140 33455',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
      description: 'Freshly baked multigrain sourdough loaves, whole-wheat burger buns, and herb dinner rolls. Prepared this morning, safe for consumption for 48 hours. Packed in bakery cartons.',
      status: 'Available',
      claimedBy: null
    },
    {
      id: 'fb-103',
      title: 'Vegetable Dum Biryani with Cooling Raita',
      restaurant: 'Marwar Grand Banquet & Caterers',
      category: 'Indian Meals',
      quantity: '70 Servings (approx. 28 kg)',
      location: 'Mansarovar',
      address: 'Near Metro Pillar 68, Mansarovar, Jaipur',
      prepTime: 'Today, 3:00 PM (Banquet Lunch)',
      deadline: 'Today before 7:00 PM',
      phone: '+91 98280 67890',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
      description: 'Aromatic long-grain basmati rice layered with fresh seasonal vegetables and saffron. Kept continuously in sealed steam trays above 65°C. Cooling mint boondi raita packed separately.',
      status: 'Available',
      claimedBy: null
    },
    {
      id: 'fb-104',
      title: 'Crisp Farm Produce Crate: Tomatoes, Greens & Apples',
      restaurant: 'Green Valley Organic Mart',
      category: 'Fruits & Vegetables',
      quantity: '4 Crates (approx. 35 kg)',
      location: 'Jagatpura',
      address: 'Behind Railway Station, Jagatpura, Jaipur',
      prepTime: 'Today, 8:00 AM Farm Delivery',
      deadline: 'Tomorrow before 12:00 PM',
      phone: '+91 97850 44556',
      image: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&w=800&q=80',
      description: 'Grade-A surplus organic farm produce: plump red tomatoes, farm spinach, mountain apples, and cucumbers. Surplus stock from farm delivery, clean and ready for meal prep.',
      status: 'Available',
      claimedBy: null
    },
    {
      id: 'fb-105',
      title: 'Slow-Cooked Dal Makhani & Jeera Basmati Rice',
      restaurant: 'Haveli Heritage Rasoi',
      category: 'Indian Meals',
      quantity: '50 Servings (approx. 20 kg)',
      location: 'C-Scheme',
      address: 'Subhash Marg, Near Statue Circle, C-Scheme, Jaipur',
      prepTime: 'Today, 2:45 PM',
      deadline: 'Today before 8:00 PM',
      phone: '+91 98291 99887',
      image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
      description: 'Rich slow-cooked black lentils simmered with butter and spices, accompanied by fluffy cumin basmati rice. Untouched from corporate buffet service, stored in insulated warm vessels.',
      status: 'Available',
      claimedBy: null
    },
    {
      id: 'fb-106',
      title: 'Cocktail Potato Samosas & Sweet Fruit Buns',
      restaurant: 'Chowpatty Evening Snacks & Sweets',
      category: 'Snacks & Beverages',
      quantity: '120 Samosas & 50 Buns',
      location: 'Tonk Road',
      address: 'Near Gopalpura Flyover, Tonk Road, Jaipur',
      prepTime: 'Today, 4:00 PM Batch',
      deadline: 'Today before 8:30 PM',
      phone: '+91 94133 11223',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
      description: 'Golden spiced potato stuffed samosas with mint coriander chutney and sweet tutti-frutti buns. Ideal for children evening shelter distribution. Cooked in pure peanut oil.',
      status: 'Available',
      claimedBy: null
    }
  ];

  // Category fallback images
  const CATEGORY_IMAGES = {
    'Indian Meals': 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    'Bakery & Bread': 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    'Fruits & Vegetables': 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&w=800&q=80',
    'Packaged Food': 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
    'Snacks & Beverages': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80'
  };

  // State
  let foodListings = [];
  let activeCategory = 'all';
  let activeLocation = 'all';
  let activeStatus = 'all';
  let activeSearchTerm = '';
  let selectedListingForClaim = null;

  /* ====================================================
     STORAGE SYNCHRONIZATION
     ==================================================== */
  function initStorage() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        foodListings = JSON.parse(stored);
      } else {
        foodListings = [...DEFAULT_LISTINGS];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(foodListings));
      }
    } catch (e) {
      console.warn('LocalStorage unavailable, using in-memory store:', e);
      foodListings = [...DEFAULT_LISTINGS];
    }
  }

  function saveStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(foodListings));
    } catch (e) {
      console.warn('LocalStorage save failed:', e);
    }
  }

  function resetToDefaultListings() {
    foodListings = JSON.parse(JSON.stringify(DEFAULT_LISTINGS));
    saveStorage();
    activeCategory = 'all';
    activeLocation = 'all';
    activeStatus = 'all';
    activeSearchTerm = '';

    const foodSearchInput = document.getElementById('foodSearchInput');
    const locationFilter = document.getElementById('locationFilter');
    const statusFilter = document.getElementById('statusFilter');
    const clearSearchBtn = document.getElementById('clearSearchBtn');

    if (foodSearchInput) foodSearchInput.value = '';
    if (locationFilter) locationFilter.value = 'all';
    if (statusFilter) statusFilter.value = 'all';
    if (clearSearchBtn) clearSearchBtn.style.display = 'none';

    updateCategoryPillUI('all');
    renderMarketplace();
    showToast('Demo Data Restored', 'Marketplace reset with default Jaipur demonstration listings.', 'info');
  }

  /* ====================================================
     EXPLORE FOOD MARKETPLACE (explore-food.html)
     ==================================================== */
  function getFilteredListings() {
    return foodListings.filter(item => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (activeLocation !== 'all' && !item.location.toLowerCase().includes(activeLocation.toLowerCase())) return false;
      if (activeStatus !== 'all' && item.status !== activeStatus) return false;

      if (activeSearchTerm) {
        const query = activeSearchTerm.toLowerCase();
        const inTitle = item.title.toLowerCase().includes(query);
        const inRestaurant = item.restaurant.toLowerCase().includes(query);
        const inLocation = item.location.toLowerCase().includes(query);
        const inAddress = (item.address || '').toLowerCase().includes(query);
        const inCategory = item.category.toLowerCase().includes(query);
        if (!inTitle && !inRestaurant && !inLocation && !inAddress && !inCategory) return false;
      }
      return true;
    });
  }

  function renderMarketplace() {
    const foodGrid = document.getElementById('foodGrid');
    if (!foodGrid) return;

    const filtered = getFilteredListings();
    const countBadge = document.getElementById('dashboardCountBadge');
    const filterTag = document.getElementById('activeFilterTag');
    const emptyState = document.getElementById('emptyState');

    if (countBadge) {
      countBadge.textContent = `Showing ${filtered.length} Food Batch${filtered.length === 1 ? '' : 'es'}`;
    }

    if (filterTag) {
      const activePills = [];
      if (activeCategory !== 'all') activePills.push(activeCategory);
      if (activeLocation !== 'all') activePills.push(activeLocation);
      if (activeStatus !== 'all') activePills.push(activeStatus);
      if (activeSearchTerm) activePills.push(`"${activeSearchTerm}"`);

      if (activePills.length > 0) {
        filterTag.style.display = 'inline-block';
        filterTag.textContent = `Filtered: ${activePills.join(' • ')}`;
      } else {
        filterTag.style.display = 'none';
      }
    }

    if (filtered.length === 0) {
      foodGrid.style.display = 'none';
      if (emptyState) emptyState.style.display = 'block';
      return;
    }

    foodGrid.style.display = 'grid';
    if (emptyState) emptyState.style.display = 'none';

    foodGrid.innerHTML = filtered.map(item => {
      const isAvailable = item.status === 'Available';
      const statusClass = isAvailable ? 'status-available' : 'status-claimed';
      const statusIcon = isAvailable ? '<i class="fa-solid fa-circle-check"></i>' : '<i class="fa-solid fa-lock"></i>';
      const statusLabel = isAvailable ? 'Available' : (item.claimedBy ? `Claimed by ${item.claimedBy}` : 'Claimed');

      return `
        <article class="food-card" data-id="${item.id}">
          <div class="food-card-thumb-wrap">
            <img 
              src="${item.image}" 
              alt="${escapeHtml(item.title)}" 
              class="food-card-img" 
              loading="lazy"
              onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80';"
            />
            <span class="food-card-cat-badge">${escapeHtml(item.category)}</span>
            <span class="food-card-status-badge ${statusClass}">
              ${statusIcon} ${escapeHtml(statusLabel)}
            </span>
          </div>

          <div class="food-card-body">
            <span class="food-card-restaurant">
              <i class="fa-solid fa-shop"></i> ${escapeHtml(item.restaurant)}
            </span>
            <h3 class="food-card-title">${escapeHtml(item.title)}</h3>

            <div class="food-card-meta-list">
              <div class="food-meta-row">
                <i class="fa-solid fa-scale-balanced"></i>
                <span><strong>Qty:</strong> ${escapeHtml(item.quantity)}</span>
              </div>
              <div class="food-meta-row">
                <i class="fa-solid fa-location-dot"></i>
                <span><strong>Pickup:</strong> ${escapeHtml(item.location)}</span>
              </div>
              <div class="food-meta-row">
                <i class="fa-solid fa-hourglass-half"></i>
                <span><strong>Deadline:</strong> <span class="text-orange">${escapeHtml(item.deadline)}</span></span>
              </div>
            </div>

            <p class="food-card-desc">${escapeHtml(item.description)}</p>

            <div class="food-card-footer">
              <button type="button" class="btn btn-outline btn-sm btn-view-details" data-id="${item.id}">
                <i class="fa-regular fa-eye"></i> Details
              </button>
              ${
                isAvailable
                  ? `<button type="button" class="btn btn-primary btn-sm btn-request-food" data-id="${item.id}">
                      <i class="fa-solid fa-hand-holding-heart"></i> Request
                    </button>`
                  : `<button type="button" class="btn btn-outline btn-sm" disabled style="opacity:0.6; cursor:not-allowed;">
                      <i class="fa-solid fa-check"></i> Reserved
                    </button>`
              }
            </div>
          </div>
        </article>
      `;
    }).join('');

    attachMarketplaceListeners();
  }

  function attachMarketplaceListeners() {
    const detailButtons = document.querySelectorAll('.btn-view-details');
    detailButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        openFoodDetailsModal(id);
      });
    });

    const requestButtons = document.querySelectorAll('.btn-request-food');
    requestButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        openClaimModal(id);
      });
    });
  }

  function updateCategoryPillUI(category) {
    const container = document.getElementById('categoryPillContainer');
    if (!container) return;
    const pills = container.querySelectorAll('.cat-pill');
    pills.forEach(pill => {
      const match = pill.getAttribute('data-category') === category;
      pill.classList.toggle('active', match);
      pill.setAttribute('aria-checked', match ? 'true' : 'false');
    });
  }

  /* ====================================================
     FEATURED LISTINGS ON HOME PAGE (index.html)
     ==================================================== */
  function renderFeaturedListings() {
    const featuredGrid = document.getElementById('featuredGrid');
    if (!featuredGrid) return;

    // Pick first 3 available listings
    const available = foodListings.filter(item => item.status === 'Available').slice(0, 3);
    const toShow = available.length > 0 ? available : foodListings.slice(0, 3);

    featuredGrid.innerHTML = toShow.map(item => `
      <article class="food-card" data-id="${item.id}">
        <div class="food-card-thumb-wrap">
          <img 
            src="${item.image}" 
            alt="${escapeHtml(item.title)}" 
            class="food-card-img" 
            loading="lazy"
            onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80';"
          />
          <span class="food-card-cat-badge">${escapeHtml(item.category)}</span>
          <span class="food-card-status-badge status-available">
            <i class="fa-solid fa-circle-check"></i> Available
          </span>
        </div>

        <div class="food-card-body">
          <span class="food-card-restaurant">
            <i class="fa-solid fa-shop"></i> ${escapeHtml(item.restaurant)}
          </span>
          <h3 class="food-card-title">${escapeHtml(item.title)}</h3>

          <div class="food-card-meta-list">
            <div class="food-meta-row">
              <i class="fa-solid fa-scale-balanced"></i>
              <span><strong>Qty:</strong> ${escapeHtml(item.quantity)}</span>
            </div>
            <div class="food-meta-row">
              <i class="fa-solid fa-location-dot"></i>
              <span><strong>Pickup:</strong> ${escapeHtml(item.location)}</span>
            </div>
            <div class="food-meta-row">
              <i class="fa-solid fa-hourglass-half"></i>
              <span><strong>Deadline:</strong> <span class="text-orange">${escapeHtml(item.deadline)}</span></span>
            </div>
          </div>

          <p class="food-card-desc">${escapeHtml(item.description)}</p>

          <div class="food-card-footer" style="grid-template-columns: 1fr;">
            <a href="explore-food.html" class="btn btn-secondary btn-sm w-full">
              <i class="fa-solid fa-arrow-right"></i> View in Marketplace
            </a>
          </div>
        </div>
      </article>
    `).join('');
  }

  /* ====================================================
     MODALS: FOOD DETAILS & NGO CLAIM
     ==================================================== */
  function openFoodDetailsModal(listingId) {
    const item = foodListings.find(l => l.id === listingId);
    const modal = document.getElementById('foodDetailsModal');
    if (!item || !modal) return;

    document.getElementById('modalFoodImg').src = item.image;
    document.getElementById('modalFoodImg').alt = item.title;
    document.getElementById('modalCategoryBadge').textContent = item.category;

    const statusBadge = document.getElementById('modalStatusBadge');
    const claimBtn = document.getElementById('modalRequestFoodBtn');

    if (item.status === 'Available') {
      statusBadge.textContent = 'Available for NGO Pickup';
      statusBadge.className = 'modal-status-badge status-available';
      if (claimBtn) {
        claimBtn.style.display = 'inline-flex';
        claimBtn.setAttribute('data-id', item.id);
      }
    } else {
      statusBadge.textContent = item.claimedBy ? `Claimed by ${item.claimedBy}` : 'Reserved';
      statusBadge.className = 'modal-status-badge status-claimed';
      if (claimBtn) claimBtn.style.display = 'none';
    }

    document.getElementById('modalFoodTitle').textContent = item.title;
    document.getElementById('modalRestaurant').innerHTML = `<i class="fa-solid fa-shop"></i> ${escapeHtml(item.restaurant)}`;
    document.getElementById('modalQuantity').textContent = item.quantity;
    document.getElementById('modalLocation').textContent = item.address || item.location;
    document.getElementById('modalDeadline').textContent = item.deadline;
    document.getElementById('modalPrepTime').textContent = item.prepTime;
    document.getElementById('modalContact').textContent = item.phone;
    document.getElementById('modalDescription').textContent = item.description;

    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('active'), 10);
    document.body.style.overflow = 'hidden';
  }

  function closeFoodDetailsModal() {
    const modal = document.getElementById('foodDetailsModal');
    if (!modal) return;
    modal.classList.remove('active');
    setTimeout(() => {
      modal.style.display = 'none';
      const claimModal = document.getElementById('requestConfirmModal');
      if (!claimModal || !claimModal.classList.contains('active')) {
        document.body.style.overflow = '';
      }
    }, 250);
  }

  function openClaimModal(listingId) {
    const item = foodListings.find(l => l.id === listingId);
    const claimModal = document.getElementById('requestConfirmModal');
    if (!item || !claimModal) return;

    selectedListingForClaim = item;
    closeFoodDetailsModal();

    document.getElementById('reqSnapshotImg').src = item.image;
    document.getElementById('reqSnapshotTitle').textContent = item.title;
    document.getElementById('reqSnapshotRestaurant').innerHTML = `<i class="fa-solid fa-shop"></i> ${escapeHtml(item.restaurant)}`;
    document.getElementById('reqSnapshotQty').textContent = item.quantity;
    document.getElementById('reqSnapshotLocation').innerHTML = `<i class="fa-solid fa-location-dot"></i> ${escapeHtml(item.location)}`;

    const form = document.getElementById('ngoClaimForm');
    if (form) {
      form.reset();
      clearFormErrors(form);
    }

    claimModal.style.display = 'flex';
    setTimeout(() => claimModal.classList.add('active'), 10);
    document.body.style.overflow = 'hidden';
  }

  function closeClaimModal() {
    const claimModal = document.getElementById('requestConfirmModal');
    if (!claimModal) return;
    claimModal.classList.remove('active');
    setTimeout(() => {
      claimModal.style.display = 'none';
      document.body.style.overflow = '';
      selectedListingForClaim = null;
    }, 250);
  }

  /* ====================================================
     FORM VALIDATION & SUBMISSIONS
     ==================================================== */
  function clearFormErrors(form) {
    const errorSpans = form.querySelectorAll('.field-error-msg');
    errorSpans.forEach(span => (span.textContent = ''));
    const invalidInputs = form.querySelectorAll('.is-invalid');
    invalidInputs.forEach(input => input.classList.remove('is-invalid'));
  }

  function setFieldError(fieldId, errorId, message) {
    const field = document.getElementById(fieldId);
    const errorSpan = document.getElementById(errorId);
    if (field) field.classList.add('is-invalid');
    if (errorSpan) errorSpan.textContent = message;
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // 1. Restaurant Food Donation Form (donate-food.html)
  function initDonationForm() {
    const donationForm = document.getElementById('donationForm');
    if (!donationForm) return;

    donationForm.addEventListener('submit', function (e) {
      e.preventDefault();
      clearFormErrors(donationForm);

      let isValid = true;
      const restaurantName = document.getElementById('restaurantName').value.trim();
      const contactPerson = document.getElementById('contactPerson').value.trim();
      const restaurantEmail = document.getElementById('restaurantEmail') ? document.getElementById('restaurantEmail').value.trim() : '';
      const phoneNumber = document.getElementById('phoneNumber').value.trim();
      const foodCategory = document.getElementById('foodCategory').value;
      const foodName = document.getElementById('foodName').value.trim();
      const foodQuantity = document.getElementById('foodQuantity').value.trim();
      const pickupAddress = document.getElementById('pickupAddress').value.trim();
      const pickupArea = document.getElementById('pickupArea').value;
      const prepTime = document.getElementById('prepTime').value.trim();
      const pickupDeadline = document.getElementById('pickupDeadline').value.trim();
      const foodImageUrl = document.getElementById('foodImageUrl') ? document.getElementById('foodImageUrl').value.trim() : '';
      const foodDescription = document.getElementById('foodDescription').value.trim();
      const foodSafetyCheck = document.getElementById('foodSafetyCheck').checked;

      if (!restaurantName) {
        setFieldError('restaurantName', 'restaurantNameError', 'Restaurant name is required.');
        isValid = false;
      }

      if (!contactPerson) {
        setFieldError('contactPerson', 'contactPersonError', 'Contact person name is required.');
        isValid = false;
      }

      if (restaurantEmail && !validateEmail(restaurantEmail)) {
        setFieldError('restaurantEmail', 'restaurantEmailError', 'Please enter a valid email address.');
        isValid = false;
      }

      if (!phoneNumber || phoneNumber.length < 8) {
        setFieldError('phoneNumber', 'phoneNumberError', 'Please enter a valid phone number (minimum 8 digits).');
        isValid = false;
      }

      if (!foodCategory) {
        setFieldError('foodCategory', 'foodCategoryError', 'Please select a food category.');
        isValid = false;
      }

      if (!foodName) {
        setFieldError('foodName', 'foodNameError', 'Food item name is required.');
        isValid = false;
      }

      if (!foodQuantity) {
        setFieldError('foodQuantity', 'foodQuantityError', 'Quantity is required (e.g. 40 Servings / 15 kg).');
        isValid = false;
      }

      if (!pickupAddress) {
        setFieldError('pickupAddress', 'pickupAddressError', 'Pickup street address is required.');
        isValid = false;
      }

      if (!pickupArea) {
        setFieldError('pickupArea', 'pickupAreaError', 'Please select the Jaipur neighborhood area.');
        isValid = false;
      }

      if (!prepTime) {
        setFieldError('prepTime', 'prepTimeError', 'Preparation timestamp is required.');
        isValid = false;
      }

      if (!pickupDeadline) {
        setFieldError('pickupDeadline', 'pickupDeadlineError', 'Pickup deadline is required.');
        isValid = false;
      }

      if (!foodDescription || foodDescription.length < 15) {
        setFieldError('foodDescription', 'foodDescriptionError', 'Please provide a helpful description (min. 15 characters).');
        isValid = false;
      }

      if (!foodSafetyCheck) {
        const checkError = document.getElementById('foodSafetyCheckError');
        if (checkError) checkError.textContent = 'You must certify food hygiene compliance.';
        isValid = false;
      }

      if (!isValid) {
        showToast('Form Incomplete', 'Please fix the highlighted fields to publish your donation.', 'error');
        return;
      }

      let finalImageUrl = foodImageUrl;
      if (!finalImageUrl) {
        finalImageUrl = CATEGORY_IMAGES[foodCategory] || CATEGORY_IMAGES['Indian Meals'];
      }

      const newListing = {
        id: 'fb-' + Date.now(),
        title: foodName,
        restaurant: restaurantName,
        category: foodCategory,
        quantity: foodQuantity,
        location: pickupArea,
        address: `${pickupAddress}, ${pickupArea}, Jaipur`,
        prepTime: prepTime,
        deadline: pickupDeadline,
        phone: phoneNumber,
        email: restaurantEmail,
        image: finalImageUrl,
        description: foodDescription,
        status: 'Available',
        claimedBy: null
      };

      foodListings.unshift(newListing);
      saveStorage();
      donationForm.reset();

      // Show confirmation notice
      const confirmationBox = document.getElementById('donationSuccessAlert');
      if (confirmationBox) {
        confirmationBox.style.display = 'block';
        confirmationBox.scrollIntoView({ behavior: 'smooth' });
      }

      showToast(
        'Surplus Food Listed!',
        `"${foodName}" from ${restaurantName} has been published to the marketplace.`,
        'success',
        6500
      );
    });

    const resetBtn = document.getElementById('resetDonationFormBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        donationForm.reset();
        clearFormErrors(donationForm);
        showToast('Form Cleared', 'Donation inputs have been cleared.', 'info');
      });
    }
  }

  // 2. NGO Food Claim Form (explore-food.html)
  function initClaimForm() {
    const ngoClaimForm = document.getElementById('ngoClaimForm');
    if (!ngoClaimForm) return;

    ngoClaimForm.addEventListener('submit', function (e) {
      e.preventDefault();
      clearFormErrors(ngoClaimForm);

      if (!selectedListingForClaim) {
        closeClaimModal();
        return;
      }

      let isValid = true;
      const ngoName = document.getElementById('claimingNgoName').value.trim();
      const coordinator = document.getElementById('claimingCoordinator').value.trim();
      const commitCheck = document.getElementById('claimCommitmentCheck').checked;

      if (!ngoName) {
        setFieldError('claimingNgoName', 'claimingNgoNameError', 'Please enter your NGO / organization name.');
        isValid = false;
      }

      if (!coordinator) {
        setFieldError('claimingCoordinator', 'claimingCoordinatorError', 'Coordinator name and phone are required.');
        isValid = false;
      }

      if (!commitCheck) {
        const checkError = document.getElementById('claimCommitmentCheckError');
        if (checkError) checkError.textContent = 'Please confirm pickup commitment with insulated carriers.';
        isValid = false;
      }

      if (!isValid) return;

      selectedListingForClaim.status = 'Claimed';
      selectedListingForClaim.claimedBy = ngoName;
      saveStorage();

      closeClaimModal();
      renderMarketplace();

      showToast(
        'Batch Successfully Reserved!',
        `"${selectedListingForClaim.title}" has been claimed by ${ngoName}. In production, pickup details and QR code are SMS dispatched.`,
        'success',
        7000
      );
    });
  }

  // 3. NGO Registration Form (ngo-register.html)
  function initNgoRegistrationForm() {
    const ngoForm = document.getElementById('ngoForm');
    if (!ngoForm) return;

    ngoForm.addEventListener('submit', function (e) {
      e.preventDefault();
      clearFormErrors(ngoForm);

      let isValid = true;
      const ngoName = document.getElementById('ngoName').value.trim();
      const ngoRegNumber = document.getElementById('ngoRegNumber').value.trim();
      const ngoContactPerson = document.getElementById('ngoContactPerson').value.trim();
      const ngoEmail = document.getElementById('ngoEmail').value.trim();
      const ngoPhone = document.getElementById('ngoPhone').value.trim();
      const ngoType = document.getElementById('ngoType') ? document.getElementById('ngoType').value : '';
      const ngoAddress = document.getElementById('ngoAddress').value.trim();
      const ngoCity = document.getElementById('ngoCity').value.trim();
      const ngoDescription = document.getElementById('ngoDescription').value.trim();

      if (!ngoName) {
        setFieldError('ngoName', 'ngoNameError', 'NGO / Organization name is required.');
        isValid = false;
      }

      if (!ngoRegNumber) {
        setFieldError('ngoRegNumber', 'ngoRegNumberError', 'Registration number / Darpan ID is required.');
        isValid = false;
      }

      if (!ngoContactPerson) {
        setFieldError('ngoContactPerson', 'ngoContactPersonError', 'Coordinator name is required.');
        isValid = false;
      }

      if (!ngoEmail || !validateEmail(ngoEmail)) {
        setFieldError('ngoEmail', 'ngoEmailError', 'Please enter a valid email address.');
        isValid = false;
      }

      if (!ngoPhone || ngoPhone.length < 8) {
        setFieldError('ngoPhone', 'ngoPhoneError', 'Please enter a valid contact phone number.');
        isValid = false;
      }

      if (!ngoType) {
        setFieldError('ngoType', 'ngoTypeError', 'Please select an organization type.');
        isValid = false;
      }

      if (!ngoAddress) {
        setFieldError('ngoAddress', 'ngoAddressError', 'Distribution address is required.');
        isValid = false;
      }

      if (!ngoCity) {
        setFieldError('ngoCity', 'ngoCityError', 'City is required.');
        isValid = false;
      }

      if (!ngoDescription || ngoDescription.length < 15) {
        setFieldError('ngoDescription', 'ngoDescriptionError', 'Please describe your distribution capacity (min 15 chars).');
        isValid = false;
      }

      if (!isValid) {
        showToast('Registration Incomplete', 'Please check and complete the required fields.', 'error');
        return;
      }

      // Save demonstration registration in localStorage
      try {
        const registrations = JSON.parse(localStorage.getItem(NGO_STORAGE_KEY) || '[]');
        registrations.push({
          ngoName,
          ngoRegNumber,
          ngoContactPerson,
          ngoEmail,
          ngoPhone,
          ngoType,
          ngoAddress,
          ngoCity,
          registeredAt: new Date().toISOString()
        });
        localStorage.setItem(NGO_STORAGE_KEY, JSON.stringify(registrations));
      } catch (err) {
        console.warn('NGO storage error:', err);
      }

      ngoForm.reset();

      const successCard = document.getElementById('ngoSuccessReceipt');
      if (successCard) {
        document.getElementById('receiptNgoName').textContent = ngoName;
        document.getElementById('receiptRegNum').textContent = ngoRegNumber;
        document.getElementById('receiptCoordinator').textContent = ngoContactPerson;
        successCard.style.display = 'block';
        successCard.scrollIntoView({ behavior: 'smooth' });
      }

      showToast(
        'NGO Partner Application Received!',
        `Thank you, ${ngoContactPerson}! "${ngoName}" has been registered in the demonstration network.`,
        'success',
        6500
      );
    });
  }

  // 4. Contact Form (contact.html)
  function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      clearFormErrors(contactForm);

      let isValid = true;
      const fullName = document.getElementById('contactFullName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const subject = document.getElementById('contactSubject').value;
      const message = document.getElementById('contactMessage').value.trim();

      if (!fullName) {
        setFieldError('contactFullName', 'contactFullNameError', 'Full name is required.');
        isValid = false;
      }

      if (!email || !validateEmail(email)) {
        setFieldError('contactEmail', 'contactEmailError', 'Please enter a valid email address.');
        isValid = false;
      }

      if (!subject) {
        setFieldError('contactSubject', 'contactSubjectError', 'Please select an inquiry type.');
        isValid = false;
      }

      if (!message || message.length < 10) {
        setFieldError('contactMessage', 'contactMessageError', 'Please write a message (at least 10 characters).');
        isValid = false;
      }

      if (!isValid) return;

      // Save message in localStorage
      try {
        const msgs = JSON.parse(localStorage.getItem(CONTACT_STORAGE_KEY) || '[]');
        msgs.push({ fullName, email, subject, message, sentAt: new Date().toISOString() });
        localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(msgs));
      } catch (err) {
        console.warn('Contact storage error:', err);
      }

      contactForm.reset();
      showToast('Message Sent Successfully!', `Thank you ${fullName}. Our team will review your inquiry shortly.`, 'success');
    });
  }

  // 5. Newsletter Subscription (universal footer)
  function initNewsletterForm() {
    const newsletterForm = document.getElementById('newsletterForm');
    if (!newsletterForm) return;

    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const emailInput = document.getElementById('newsletterEmail');
      const errorMsg = document.getElementById('newsletterError');
      const email = emailInput ? emailInput.value.trim() : '';

      if (!email || !validateEmail(email)) {
        if (errorMsg) errorMsg.textContent = 'Please enter a valid email address.';
        return;
      }

      if (errorMsg) errorMsg.textContent = '';
      newsletterForm.reset();
      showToast('Subscribed!', `Updates on food rescue milestones will be sent to ${email}.`, 'success');
    });
  }

  /* ====================================================
     IMPACT METRICS ANIMATION (impact.html & index.html)
     ==================================================== */
  function initImpactCounters() {
    const impactGrid = document.getElementById('impactStatGrid');
    if (!impactGrid) return;

    let impactAnimated = false;

    function animateImpactCounters() {
      const counters = document.querySelectorAll('.impact-counter');
      const duration = 2000;

      counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'), 10) || 0;
        const startTime = performance.now();

        function updateCounter(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const easeOut = 1 - Math.pow(1 - progress, 3);
          const currentVal = Math.floor(easeOut * target);

          counter.textContent = currentVal.toLocaleString('en-IN');

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target.toLocaleString('en-IN');
          }
        }

        requestAnimationFrame(updateCounter);
      });
    }

    if ('IntersectionObserver' in window) {
      const impactObserver = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting && !impactAnimated) {
              impactAnimated = true;
              animateImpactCounters();
            }
          });
        },
        { threshold: 0.2 }
      );
      impactObserver.observe(impactGrid);
    } else {
      animateImpactCounters();
    }
  }

  /* ====================================================
     FAQ ACCORDION (contact.html & index.html)
     ==================================================== */
  function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
      const questionBtn = item.querySelector('.faq-question');
      const answer = item.querySelector('.faq-answer');

      if (questionBtn && answer) {
        questionBtn.addEventListener('click', () => {
          const isActive = item.classList.contains('active');

          faqItems.forEach(otherItem => {
            if (otherItem !== item) {
              otherItem.classList.remove('active');
              const otherBtn = otherItem.querySelector('.faq-question');
              const otherAns = otherItem.querySelector('.faq-answer');
              if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
              if (otherAns) otherAns.style.maxHeight = null;
            }
          });

          if (isActive) {
            item.classList.remove('active');
            questionBtn.setAttribute('aria-expanded', 'false');
            answer.style.maxHeight = null;
          } else {
            item.classList.add('active');
            questionBtn.setAttribute('aria-expanded', 'true');
            answer.style.maxHeight = answer.scrollHeight + 'px';
          }
        });
      }
    });
  }

  /* ====================================================
     MOBILE DRAWER NAVIGATION (UNIVERSAL)
     ==================================================== */
  function initMobileDrawer() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const drawerOverlay = document.getElementById('drawerOverlay');
    const drawerCloseBtn = document.getElementById('drawerCloseBtn');

    if (!mobileMenuToggle || !mobileDrawer || !drawerOverlay) return;

    function openMobileDrawer() {
      mobileDrawer.classList.add('active');
      drawerOverlay.classList.add('active');
      mobileDrawer.setAttribute('aria-hidden', 'false');
      drawerOverlay.setAttribute('aria-hidden', 'false');
      mobileMenuToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    function closeMobileDrawer() {
      mobileDrawer.classList.remove('active');
      drawerOverlay.classList.remove('active');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      drawerOverlay.setAttribute('aria-hidden', 'true');
      mobileMenuToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    mobileMenuToggle.addEventListener('click', openMobileDrawer);
    if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeMobileDrawer);
    drawerOverlay.addEventListener('click', closeMobileDrawer);

    window.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        closeMobileDrawer();
        closeFoodDetailsModal();
        closeClaimModal();
      }
    });
  }

  /* ====================================================
     STICKY HEADER & BACK-TO-TOP BUTTON
     ==================================================== */
  function initHeaderAndBackToTop() {
    const header = document.getElementById('header');
    const backToTopBtn = document.getElementById('backToTopBtn');

    window.addEventListener('scroll', () => {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop;
      if (header) {
        header.classList.toggle('scrolled', scrollY > 40);
      }
      if (backToTopBtn) {
        backToTopBtn.classList.toggle('visible', scrollY > 400);
      }
    });

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /* ====================================================
     TOAST NOTIFICATION ENGINE
     ==================================================== */
  function showToast(title, message, type = 'success', duration = 4500) {
    const toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast-pill toast-${type}`;

    let iconHtml = '<i class="fa-solid fa-circle-check toast-icon"></i>';
    if (type === 'error') {
      iconHtml = '<i class="fa-solid fa-circle-xmark toast-icon"></i>';
    } else if (type === 'info') {
      iconHtml = '<i class="fa-solid fa-circle-info toast-icon"></i>';
    }

    toast.innerHTML = `
      ${iconHtml}
      <div class="toast-content">
        <h5 class="toast-title">${escapeHtml(title)}</h5>
        <p class="toast-msg">${escapeHtml(message)}</p>
      </div>
      <button class="toast-close-btn" aria-label="Close notification">&times;</button>
    `;

    toastContainer.appendChild(toast);

    const closeBtn = toast.querySelector('.toast-close-btn');
    let timerId = null;

    function removeToast() {
      if (timerId) clearTimeout(timerId);
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(15px)';
      setTimeout(() => {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 300);
    }

    if (closeBtn) closeBtn.addEventListener('click', removeToast);
    timerId = setTimeout(removeToast, duration);
  }

  /* ====================================================
     MARKETPLACE CONTROLS (explore-food.html)
     ==================================================== */
  function initMarketplaceControls() {
    const foodSearchInput = document.getElementById('foodSearchInput');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    const locationFilter = document.getElementById('locationFilter');
    const statusFilter = document.getElementById('statusFilter');
    const categoryPillContainer = document.getElementById('categoryPillContainer');
    const resetDashboardBtn = document.getElementById('resetDashboardBtn');
    const emptyResetBtn = document.getElementById('emptyResetBtn');

    if (foodSearchInput) {
      foodSearchInput.addEventListener('input', function () {
        activeSearchTerm = this.value.trim();
        if (clearSearchBtn) {
          clearSearchBtn.style.display = activeSearchTerm.length > 0 ? 'block' : 'none';
        }
        renderMarketplace();
      });
    }

    if (clearSearchBtn) {
      clearSearchBtn.addEventListener('click', function () {
        if (foodSearchInput) foodSearchInput.value = '';
        activeSearchTerm = '';
        clearSearchBtn.style.display = 'none';
        renderMarketplace();
      });
    }

    if (locationFilter) {
      locationFilter.addEventListener('change', function () {
        activeLocation = this.value;
        renderMarketplace();
      });
    }

    if (statusFilter) {
      statusFilter.addEventListener('change', function () {
        activeStatus = this.value;
        renderMarketplace();
      });
    }

    if (categoryPillContainer) {
      categoryPillContainer.addEventListener('click', function (e) {
        const pill = e.target.closest('.cat-pill');
        if (!pill) return;
        const category = pill.getAttribute('data-category');
        activeCategory = category;
        updateCategoryPillUI(category);
        renderMarketplace();
      });
    }

    if (resetDashboardBtn) {
      resetDashboardBtn.addEventListener('click', resetToDefaultListings);
    }

    if (emptyResetBtn) {
      emptyResetBtn.addEventListener('click', () => {
        activeCategory = 'all';
        activeLocation = 'all';
        activeStatus = 'all';
        activeSearchTerm = '';
        if (foodSearchInput) foodSearchInput.value = '';
        if (locationFilter) locationFilter.value = 'all';
        if (statusFilter) statusFilter.value = 'all';
        if (clearSearchBtn) clearSearchBtn.style.display = 'none';
        updateCategoryPillUI('all');
        renderMarketplace();
      });
    }

    // Modal close hooks
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalCancelBtn = document.getElementById('modalCancelBtn');
    const modalRequestFoodBtn = document.getElementById('modalRequestFoodBtn');
    const requestModalCloseBtn = document.getElementById('requestModalCloseBtn');
    const claimCancelBtn = document.getElementById('claimCancelBtn');

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeFoodDetailsModal);
    if (modalCancelBtn) modalCancelBtn.addEventListener('click', closeFoodDetailsModal);
    if (modalRequestFoodBtn) {
      modalRequestFoodBtn.addEventListener('click', () => {
        const id = modalRequestFoodBtn.getAttribute('data-id');
        openClaimModal(id);
      });
    }

    if (requestModalCloseBtn) requestModalCloseBtn.addEventListener('click', closeClaimModal);
    if (claimCancelBtn) claimCancelBtn.addEventListener('click', closeClaimModal);

    window.addEventListener('click', e => {
      const foodModal = document.getElementById('foodDetailsModal');
      const claimModal = document.getElementById('requestConfirmModal');
      if (e.target === foodModal) closeFoodDetailsModal();
      if (e.target === claimModal) closeClaimModal();
    });
  }

  /* Expose category filter for external cards (e.g. from homepage or categories) */
  window.foodBridgeApp = {
    filterByCategory: function(categoryName) {
      if (window.location.pathname.includes('explore-food.html')) {
        activeCategory = categoryName;
        updateCategoryPillUI(categoryName);
        renderMarketplace();
        window.scrollTo({ top: 300, behavior: 'smooth' });
      } else {
        window.location.href = `explore-food.html?category=${encodeURIComponent(categoryName)}`;
      }
    }
  };

  /* Check URL params on explore-food.html load */
  function checkUrlParams() {
    const urlParams = new URLSearchParams(window.location.search);
    const cat = urlParams.get('category');
    if (cat) {
      activeCategory = cat;
      updateCategoryPillUI(cat);
      renderMarketplace();
    }
  }

  /* ====================================================
     DOM READY INITIALIZATION
     ==================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initStorage();
    initMobileDrawer();
    initHeaderAndBackToTop();
    initNewsletterForm();

    // Check which page we are on and initialize its modules
    if (document.getElementById('foodGrid')) {
      // explore-food.html
      renderMarketplace();
      initMarketplaceControls();
      initClaimForm();
      checkUrlParams();
    }

    if (document.getElementById('featuredGrid')) {
      // index.html
      renderFeaturedListings();
    }

    if (document.getElementById('donationForm')) {
      // donate-food.html
      initDonationForm();
    }

    if (document.getElementById('ngoForm')) {
      // ngo-register.html
      initNgoRegistrationForm();
    }

    if (document.getElementById('impactStatGrid')) {
      // impact.html or index.html
      initImpactCounters();
    }

    if (document.getElementById('contactForm')) {
      // contact.html
      initContactForm();
    }

    if (document.querySelector('.faq-item')) {
      // contact.html or index.html
      initFaqAccordion();
    }

    console.log('Food Bridge multi-page engine initialized.');
  });

})();
