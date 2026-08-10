/* ==========================================
   PROPERIA JAVASCRIPT & JQUERY CONTROLS (v13)
   Theme: Bangalore Immersive Full-Screen Onyx & Gold Portal
   Fully Functional Interactivity & Multi-Stage Floating Forms
   ========================================== */

// --- 1. Global Mock Databases (20 Bangalore Properties with High-Res Image Assets) ---
let globalProperties = [
    // Indiranagar (Luxury Residentials)
    {
        id: 1,
        title: "Ultra-Luxury 3 BHK Penthouse",
        price: 22000000,
        locality: "Indiranagar",
        type: "Flat",
        intent: "Buy",
        tag: "Luxury Residentials",
        imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&auto=format&fit=crop&q=80",
        description: "Breathtaking deck views of Indiranagar's canopy, private rooftop terrace garden, personal elevator, smart automation."
    },
    {
        id: 2,
        title: "Spacious 4 BHK Presidential Villa",
        price: 45000000,
        locality: "Indiranagar",
        type: "Villa",
        intent: "Buy",
        tag: "Luxury Residentials",
        imageUrl: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&auto=format&fit=crop&q=80",
        description: "Premium independent villa with private swimming pool, landscaped lawn, high-tech secure double garage in Indiranagar's elite residential zone."
    },
    {
        id: 3,
        title: "Modern 3 BHK Luxury Apartment",
        price: 18000000,
        locality: "Indiranagar",
        type: "Flat",
        intent: "Buy",
        tag: "Luxury Residentials",
        imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&auto=format&fit=crop&q=80",
        description: "Architect-designed flat with Italian marble flooring, built-in German appliances, and double-height ceiling balcony."
    },

    // Jayanagar (Family friendly)
    {
        id: 4,
        title: "Classic 2 BHK Family Apartment",
        price: 8500000,
        locality: "Jayanagar",
        type: "Flat",
        intent: "Buy",
        tag: "Family friendly",
        imageUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400&auto=format&fit=crop&q=80",
        description: "Excellent cross-ventilation, separate puja room, solid teak woodwork, walking distance to Jayanagar 4th Block complex and premier schools."
    },
    {
        id: 5,
        title: "Premium 3 BHK Residential Flat",
        price: 15000000,
        locality: "Jayanagar",
        type: "Flat",
        intent: "Buy",
        tag: "Family friendly",
        imageUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&auto=format&fit=crop&q=80",
        description: "Located in a serene tree-lined lane. Features spacious bedrooms, modular kitchen with piped gas, water harvesting, and 24/7 security."
    },
    {
        id: 6,
        title: "Independent 4 BHK Family Bungalow",
        price: 28000000,
        locality: "Jayanagar",
        type: "Bungalow",
        intent: "Buy",
        tag: "Family friendly",
        imageUrl: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=400&auto=format&fit=crop&q=80",
        description: "Beautiful multi-generation bungalow with small ornamental garden, spacious sit-out, modern amenities, and peaceful environment."
    },

    // Koramangala (Transport friendly)
    {
        id: 7,
        title: "Cozy 1 BHK Tech-Professional Flat",
        price: 35000,
        locality: "Koramangala",
        type: "Flat",
        intent: "Rent",
        tag: "Transport friendly",
        imageUrl: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&auto=format&fit=crop&q=80",
        description: "Fully furnished 1 BHK perfect for young professionals. High-speed fiber internet, central location, excellent bus and metro feeder connectivity."
    },
    {
        id: 8,
        title: "Premium 2 BHK Transit Flat",
        price: 45000,
        locality: "Koramangala",
        type: "Flat",
        intent: "Rent",
        tag: "Transport friendly",
        imageUrl: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&auto=format&fit=crop&q=80",
        description: "Excellent apartment located near major inner ring roads, directly accessible to corporate hubs. Secure parking space."
    },
    {
        id: 9,
        title: "Modern 3 BHK Koramangala Flat",
        price: 11000000,
        locality: "Koramangala",
        type: "Flat",
        intent: "Buy",
        tag: "Transport friendly",
        imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&auto=format&fit=crop&q=80",
        description: "Sunlit spacious flat in Koramangala 3rd block. Dedicated double-stack car park, close to top dining hubs and public transit."
    },

    // Whitefield (Emerging Localities)
    {
        id: 10,
        title: "High-Rise 2 BHK IT Apartment",
        price: 7500000,
        locality: "Whitefield",
        type: "Flat",
        intent: "Buy",
        tag: "Emerging Localities",
        imageUrl: "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=400&auto=format&fit=crop&q=80",
        description: "Modern modular apartment close to major tech parks (ITPB). Features club membership, squash courts, and robust security."
    },
    {
        id: 11,
        title: "Sleek 3 BHK Luxury Penthouse",
        price: 14000000,
        locality: "Whitefield",
        type: "Flat",
        intent: "Buy",
        tag: "Emerging Localities",
        imageUrl: "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=400&auto=format&fit=crop&q=80",
        description: "Fabulous double-height penthouse with panoramic skyline view, private workspace studio, and top-tier finishes in the heart of Whitefield IT zone."
    },
    {
        id: 12,
        title: "Contemporary 4 BHK Gated Villa",
        price: 31000000,
        locality: "Whitefield",
        type: "Villa",
        intent: "Buy",
        tag: "Emerging Localities",
        imageUrl: "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=400&auto=format&fit=crop&q=80",
        description: "Eco-friendly, vastu-compliant premium villa featuring modular kitchen systems, solar panel grid, and private backyard inside a green gated society."
    },

    // Electronic City (Emerging Localities)
    {
        id: 13,
        title: "Compact Smart Student Studio",
        price: 12000,
        locality: "Electronic City",
        type: "Flat",
        intent: "Rent",
        tag: "Emerging Localities",
        imageUrl: "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=400&auto=format&fit=crop&q=80",
        description: "Cozy student or trainee studio apartment, highly connected to Electronic City Phase 1 enterprise centers. In-unit washing unit."
    },
    {
        id: 14,
        title: "Sleek 2 BHK Gated Community Flat",
        price: 5500000,
        locality: "Electronic City",
        type: "Flat",
        intent: "Buy",
        tag: "Emerging Localities",
        imageUrl: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&auto=format&fit=crop&q=80",
        description: "Excellent value 2 BHK with full community pool and gymnasium amenities. Fully gated, backup power, water filtration plant."
    },
    {
        id: 15,
        title: "Premium 3 BHK Modern Apartment",
        price: 8000000,
        locality: "Electronic City",
        type: "Flat",
        intent: "Buy",
        tag: "Emerging Localities",
        imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&auto=format&fit=crop&q=80",
        description: "Spacious flat located in Electronic City phase 2. Designed for technology professionals with high safety measures and play area."
    },

    // Sadashivanagar (Luxury Residentials)
    {
        id: 16,
        title: "Exquisite 4 BHK Heritage Mansion",
        price: 65000000,
        locality: "Sadashivanagar",
        type: "Bungalow",
        intent: "Buy",
        tag: "Luxury Residentials",
        imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&auto=format&fit=crop&q=80",
        description: "A gorgeous luxury heritage estate in Sadashivanagar. Majestic pillars, tall ceilings, private landscaped courtyard and historic charm."
    },

    // HSR Layout (Family friendly)
    {
        id: 17,
        title: "Executive 3 BHK Residential Flat",
        price: 12000000,
        locality: "HSR Layout",
        type: "Flat",
        intent: "Buy",
        tag: "Family friendly",
        imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&auto=format&fit=crop&q=80",
        description: "Highly demanded flat in HSR Sector 2. Quiet neighborhood, multiple local parks nearby, solar water heaters, modular wardrobes."
    },

    // Malleshwaram (Family friendly)
    {
        id: 18,
        title: "Cozy 2 BHK Traditional House",
        price: 9500000,
        locality: "Malleshwaram",
        type: "Bungalow",
        intent: "Buy",
        tag: "Family friendly",
        imageUrl: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=400&auto=format&fit=crop&q=80",
        description: "Independent single-floor house reflecting traditional Bangalore architecture. Close to temples, flower markets, and schools."
    },

    // Hebbal (Luxury Residentials)
    {
        id: 19,
        title: "Luxury 3 BHK Lake-View Apartment",
        price: 16000000,
        locality: "Hebbal",
        type: "Flat",
        intent: "Buy",
        tag: "Luxury Residentials",
        imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&auto=format&fit=crop&q=80",
        description: "Breathtaking views of Hebbal Lake. High floor, French windows, and premium lake-facing layout."
    },

    // Bellandur (Transport friendly)
    {
        id: 20,
        title: "Cozy 2 BHK IT Executive Rental",
        price: 28000,
        locality: "Bellandur",
        type: "Flat",
        intent: "Rent",
        tag: "Transport friendly",
        imageUrl: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&auto=format&fit=crop&q=80",
        description: "Semi-furnished apartment located inside an IT corridor. Gated parking, continuous water supply, and easy transport access."
    }
];

// Expanded Database (8 entries) for Brokers
let globalBrokers = [
    { id: 1, name: "Rahul Sharma", agency: "Royale Realty Solutions", rating: "★ ★ ★ ★ ★ 4.9", imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80", desc: "Expert in Indiranagar and Sadashivanagar properties. 12+ years experience." },
    { id: 2, name: "Aditi Rao", agency: "Bangalore Elite Estates", rating: "★ ★ ★ ★ ☆ 4.5", imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80", desc: "Specializes in luxury villa listings and premium layouts." },
    { id: 3, name: "Amit Patel", agency: "Koramangala Property Finder", rating: "★ ★ ★ ★ ☆ 4.7", imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80", desc: "Specializes in rental and commercial spaces near tech clusters." },
    { id: 4, name: "Sameer Joshi", agency: "Prime Prime Realtors", rating: "★ ★ ★ ★ ★ 4.8", imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80", desc: "Trusted advisor for property portfolios and high-value transactions." },
    // Additional Brokers
    { id: 5, name: "Priya Naidu", agency: "Deccan Homes Agency", rating: "★ ★ ★ ★ ☆ 4.6", imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80", desc: "Residential expert in HSR Layout and Jayanagar societies." },
    { id: 6, name: "Karthik Raj", agency: "Garden City Realty", rating: "★ ★ ★ ★ ☆ 4.4", imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80", desc: "Decades of experience in land acquisition and plotted developments." },
    { id: 7, name: "Meera Nair", agency: "Silicon Valley Brokerage", rating: "★ ★ ★ ★ ☆ 4.7", imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80", desc: "Specialist in Whitefield corporate relocations and gated complexes." },
    { id: 8, name: "Vikram Gowda", agency: "Namma Bengaluru Properties", rating: "★ ★ ★ ★ ★ 4.9", imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80", desc: "High-value specialist in Bangalore heritage properties and luxury penthouses." }
];

// Expanded Database (8 entries) for Builders with company_name corrected
let globalBuilders = [
    { id: 1, company_name: "Godrej Properties", completed: "34 Completed Projects", rating: "★ ★ ★ ★ ★ 4.9", imageUrl: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=150&auto=format&fit=crop&q=80", desc: "Leading national builder bringing standard green developments to Bangalore." },
    { id: 2, company_name: "Kolte Patil Developers", completed: "22 Completed Projects", rating: "★ ★ ★ ★ ☆ 4.4", imageUrl: "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=150&auto=format&fit=crop&q=80", desc: "Highly recognized builder focusing on family-friendly premium apartment spaces." },
    { id: 3, company_name: "Puravankara Projects", completed: "45 Completed Projects", rating: "★ ★ ★ ★ ☆ 4.8", imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=150&auto=format&fit=crop&q=80", desc: "Pioneering builder specializing in themes of luxury and architectural marvels." },
    { id: 4, company_name: "Sobha Limited", completed: "52 Completed Projects", rating: "★ ★ ★ ★ ★ 4.9", imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=150&auto=format&fit=crop&q=80", desc: "Strict quality control builder with backward integration systems for premium finishes." },
    // Additional Builders
    { id: 5, company_name: "Prestige Group", completed: "88 Completed Projects", rating: "★ ★ ★ ★ ★ 4.9", imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=150&auto=format&fit=crop&q=80", desc: "One of Bangalore's largest and most trusted developers in commercial & residential." },
    { id: 6, company_name: "Brigade Group", completed: "65 Completed Projects", rating: "★ ★ ★ ★ ☆ 4.7", imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=150&auto=format&fit=crop&q=80", desc: "Pioneering integrated townships and modern tech complexes." },
    { id: 7, company_name: "Salarpuria Sattva", completed: "40 Completed Projects", rating: "★ ★ ★ ★ ☆ 4.6", imageUrl: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=150&auto=format&fit=crop&q=80", desc: "Innovation-driven builder focusing on sustainable and smart workspaces." },
    { id: 8, company_name: "Shriram Properties", completed: "30 Completed Projects", rating: "★ ★ ★ ★ ☆ 4.3", imageUrl: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=150&auto=format&fit=crop&q=80", desc: "Focused on high-value, quality budget housing for technology professionals." }
];

// Top Localities in Bangalore Data (With beautiful real-world Indian real estate pictures)
let globalLocalities = [
    {
        name: "Jayanagar",
        category: "family",
        imageUrl: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=400&auto=format&fit=crop&q=80",
        description: "Residential suburb with leafy avenues, multi-generational playgrounds, parks, and peaceful residential layouts.",
        tagLabel: "Family friendly"
    },
    {
        name: "Koramangala",
        category: "transport",
        imageUrl: "https://images.unsplash.com/photo-1570129476815-ba368ac77013?w=400&auto=format&fit=crop&q=80",
        description: "Excellent layout with direct connectivity to Ring Roads, inner transport terminals, and close proximity to major tech parks.",
        tagLabel: "Transport friendly"
    },
    {
        name: "Indiranagar",
        category: "luxury",
        imageUrl: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400&auto=format&fit=crop&q=80",
        description: "A-class upscale neighborhood featuring architectural bungalows, lush tree cover, and high-end commercial boutique spaces.",
        tagLabel: "Luxury Residentials"
    },
    {
        name: "Whitefield",
        category: "emerging",
        imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&auto=format&fit=crop&q=80",
        description: "Fast-developing tech phase with major multi-national IT enterprises, expansive residential townships, and excellent retail hubs.",
        tagLabel: "Emerging Localities"
    },
    {
        name: "Electronic City",
        category: "emerging",
        imageUrl: "https://images.unsplash.com/photo-1512403754473-2785561399cf?w=400&auto=format&fit=crop&q=80",
        description: "Massive industrial and tech township hub with extensive ongoing municipal expansions and budget-friendly rental options.",
        tagLabel: "Emerging Localities"
    }
];

// Active state for current user session
let currentUser = null;

// Container to track active workflows
let currentWorkflow = {
    intent: "",       // "Buy", "Rent", "Sell"
    propertyType: ""  // "Flat", "Villa", "Bungalow"
};

// State to track if sections are expanded
let propertiesExpanded = false;
let brokersExpanded = false;
let buildersExpanded = false;

// --- 2. Application Entry Initialization ---
$(document).ready(function() {
    console.log("Properia v13 Premium Onyx & Gold Theme Engaged.");
    
    // Core Layout Binding
    initSidebarControls();
    initCarouselControls();
    initLocalityFilters();
    initWorkflowSelection();
    initViewMoreToggles();
    
    // Render feeds
    renderPropertyCarousel(globalProperties);
    renderBrokersGrid(globalBrokers);
    renderBuildersGrid(globalBuilders);
    renderLocalitiesGrid(globalLocalities);

    // Initial Session UI
    updateUserSessionUI();
});

// --- 3. Dynamic Sidebar Controls ---
function initSidebarControls() {
    $('.side-nav ul li').on('click', function() {
        var targetSection = $(this).data('section');
        
        if (targetSection === 'logout-action') {
            handleLogoutWorkflow();
            return;
        }

        // Switch Active Class
        $('.side-nav ul li').removeClass('active');
        $(this).addClass('active');

        // Home View Trigger
        if (targetSection === 'home-section') {
            $('.content-section').removeClass('active-section').hide();
            $('#home-section').fadeIn(350).addClass('active-section');
            return;
        }

        // Floating Modal Workflows for Buy, Rent, Sell
        if (targetSection === 'Buy' || targetSection === 'Rent' || targetSection === 'Sell') {
            openWorkflowStep1(targetSection);
        }
    });
    
    // Logo Click triggers default home view refresh
    $('#logo-refresh').on('click', function() {
        resetFilters();
        $('.side-nav ul li[data-section="home-section"]').click();
    });
}

// --- 4. Render Property Carousel & Expandable Grid ---
function renderPropertyCarousel(propertiesToRender) {
    var carousel = $('#owner-properties-carousel');
    carousel.empty();

    if (propertiesToRender.length === 0) {
        carousel.html('<p style="padding: 30px; font-weight: 700; color: #c29b68; text-align: center; width: 100%;">No properties match your current filters.</p>');
        return;
    }

    if (propertiesExpanded) {
        $('#slide-right-btn').hide();
        carousel.css({
            'display': 'grid',
            'grid-template-columns': 'repeat(auto-fill, minmax(220px, 1fr))',
            'gap': '20px',
            'width': '100%',
            'margin-left': '0'
        });
    } else {
        $('#slide-right-btn').show();
        carousel.css({
            'display': 'flex',
            'grid-template-columns': 'none',
            'gap': '15px',
            'width': 'max-content',
            'margin-left': '0px'
        });
    }

    propertiesToRender.forEach(function(prop) {
        var cardHtml = `
            <div class="property-card" onclick="openPropertyDetail(${prop.id})">
                <div class="card-img-placeholder">
                    <img src="${prop.imageUrl}" alt="${prop.title}">
                </div>
                <div class="card-info">
                    <span class="property-badge">${prop.intent} - ${prop.type}</span>
                    <h4>${prop.title}</h4>
                    <p class="location-tag">📍 ${prop.locality}, Bangalore</p>
                    <p class="price-tag">${formatCurrency(prop.price, prop.intent)}</p>
                </div>
            </div>
        `;
        carousel.append(cardHtml);
    });
}

// Format pricing
function formatCurrency(price, intent) {
    if (intent === 'Rent') {
        return "₹" + price.toLocaleString('en-IN') + "/mo";
    } else {
        if (price >= 10000000) {
            return "₹" + (price / 10000000).toFixed(2) + " Cr";
        } else {
            return "₹" + (price / 100000).toFixed(1) + " Lakh";
        }
    }
}

// --- 5. Carousel Arrow Slide Control ---
function initCarouselControls() {
    var cardWidth = 235;
    var currentScrollPos = 0;

    $('#slide-right-btn').on('click', function() {
        if (propertiesExpanded) return;

        var visibleCarousel = $('#owner-properties-carousel');
        var cardCount = visibleCarousel.children('.property-card').length;
        var maxScroll = cardWidth * (cardCount - 4);
        
        if (maxScroll <= 0) return;

        if (currentScrollPos < maxScroll) {
            currentScrollPos += cardWidth;
        } else {
            currentScrollPos = 0;
        }

        visibleCarousel.animate({
            'margin-left': -currentScrollPos + 'px'
        }, 300);
    });
}

// --- 6. Locality Interactions & FLOATING WINDOW RENDER (Critical Upgrade) ---
function renderLocalitiesGrid(localities) {
    var grid = $('.localities-grid-3col');
    grid.empty();

    localities.forEach(function(loc) {
        var cardHtml = `
            <div class="locality-wire-card" data-category="${loc.category}" onclick="handleLocalityClick('${loc.name}')">
                <div class="locality-img-hdr" style="background-image: linear-gradient(rgba(0,0,0,0.15), rgba(0,0,0,0.45)), url('${loc.imageUrl}');">
                    ${loc.name}
                </div>
                <div class="locality-body">
                    <h4>${loc.name} Area</h4>
                    <p>${loc.description}</p>
                    <span class="locality-tag-indicator">${loc.tagLabel}</span>
                </div>
            </div>
        `;
        grid.append(cardHtml);
    });
}

function initLocalityFilters() {
    $('.localities-badge-filters .locality-filter-badge').on('click', function() {
        $('.localities-badge-filters .locality-filter-badge').removeClass('active-filter');
        $(this).addClass('active-filter');

        var filterCategory = $(this).data('filter');
        
        if (filterCategory === 'all') {
            $('.locality-wire-card').fadeIn(250);
        } else {
            $('.locality-wire-card').each(function() {
                var cardTag = $(this).data('category');
                if (cardTag === filterCategory) {
                    $(this).fadeIn(250);
                } else {
                    $(this).fadeOut(150);
                }
            });
        }
    });
}

// REQUIREMENT 3: Open properties in a beautiful FLOATING WINDOW instead of redirecting
function handleLocalityClick(localityName) {
    console.log("Locality clicked: " + localityName);

    // Filter properties to match the chosen locality
    var matches = globalProperties.filter(function(p) {
        return p.locality.toLowerCase() === localityName.toLowerCase();
    });

    // Populate the FLOATING modal grid
    var grid = $('#locality-modal-grid-container');
    grid.empty();

    $('#locality-modal-view-title').text(`Premium Properties in ${localityName}`);

    if (matches.length === 0) {
        grid.html('<p style="grid-column: 1/-1; padding: 30px; font-weight: 700; color: #c29b68; text-align: center; width: 100%;">No active listings in this locality.</p>');
    } else {
        matches.forEach(function(prop) {
            var cardHtml = `
                <div class="property-card" style="width: 100%;" onclick="openPropertyDetail(${prop.id})">
                    <div class="card-img-placeholder">
                        <img src="${prop.imageUrl}" alt="${prop.title}">
                    </div>
                    <div class="card-info">
                        <span class="property-badge">${prop.intent} - ${prop.type}</span>
                        <h4 style="font-size: 14px;">${prop.title}</h4>
                        <p class="location-tag">📍 ${prop.locality}, Bangalore</p>
                        <p class="price-tag" style="font-size: 15px;">${formatCurrency(prop.price, prop.intent)}</p>
                    </div>
                </div>
            `;
            grid.append(cardHtml);
        });
    }

    // Open the FLOATING window overlay
    openModal('locality-properties-modal');
}

// --- 7. Render Brokers & Builders Grids ---
function renderBrokersGrid(brokers) {
    var grid = $('#brokers-grid-container');
    grid.empty();

    var displayList = brokersExpanded ? brokers : brokers.slice(0, 4);

    displayList.forEach(function(broker) {
        var cardHtml = `
            <div class="partner-card" onclick="openBrokerModal(${broker.id})">
                <div class="partner-img-box">
                    <img src="${broker.imageUrl}" alt="${broker.name}">
                </div>
                <div class="partner-details">
                    <h4>${broker.agency}</h4>
                    <p class="partner-sub">Lead Agent: ${broker.name}</p>
                    <p class="partner-rating">${broker.rating}</p>
                </div>
            </div>
        `;
        grid.append(cardHtml);
    });
}

function renderBuildersGrid(builders) {
    var grid = $('#builders-grid-container');
    grid.empty();

    var displayList = buildersExpanded ? builders : builders.slice(0, 4);

    displayList.forEach(function(builder) {
        var cardHtml = `
            <div class="partner-card" onclick="openBuilderModal(${builder.id})">
                <div class="partner-img-box">
                    <img src="${builder.imageUrl}" alt="${builder.company_name}">
                </div>
                <div class="partner-details">
                    <h4>${builder.company_name}</h4>
                    <p class="partner-sub">${builder.completed}</p>
                    <p class="partner-rating">${builder.rating}</p>
                </div>
            </div>
        `;
        grid.append(cardHtml);
    });
}

// Bind View More Expanders
function initViewMoreToggles() {
    $('#view-more-properties-btn').on('click', function() {
        propertiesExpanded = !propertiesExpanded;
        renderPropertyCarousel(globalProperties);
        $(this).text(propertiesExpanded ? "Show Carousel View" : "View All Properties (20)");
    });

    $('#view-more-brokers-btn').on('click', function() {
        brokersExpanded = !brokersExpanded;
        renderBrokersGrid(globalBrokers);
        $(this).text(brokersExpanded ? "View Less Brokers" : "View More Brokers");
    });

    $('#view-more-builders-btn').on('click', function() {
        buildersExpanded = !buildersExpanded;
        renderBuildersGrid(globalBuilders);
        $(this).text(buildersExpanded ? "View Less Builders" : "View More Builders");
    });
}

// --- 8. Floating Detail Modals ---
function openPropertyDetail(propertyId) {
    var prop = globalProperties.find(p => p.id === propertyId);
    if (!prop) return;

    $('#detail-title').text(prop.title);
    $('#detail-price').text(formatCurrency(prop.price, prop.intent));
    $('#detail-location').text(`📍 Locality: ${prop.locality}, Bangalore`);
    $('#detail-badge').text(prop.intent);
    $('#detail-tag').text(prop.tag);
    $('#detail-desc').text(prop.description);
    $('#detail-img-box').html(`<img src="${prop.imageUrl}" alt="${prop.title}" style="width:100%; height:100%; object-fit:cover;">`);

    openModal('property-detail-modal');
}

function openBrokerModal(brokerId) {
    var broker = globalBrokers.find(b => b.id === brokerId);
    if (!broker) return;

    $('#broker-detail-title').text(broker.agency);
    $('#broker-detail-agent').text(`Lead Agent: ${broker.name}`);
    $('#broker-detail-rating').text(broker.rating);
    $('#broker-detail-desc').text(broker.desc);
    $('#broker-detail-img-box').html(`<img src="${broker.imageUrl}" alt="${broker.name}" style="width:100%; height:100%; object-fit:cover;">`);
    $('#hidden-broker-id').val(broker.id);

    openModal('broker-detail-modal');
}

def_builder = "Company Corporate Headquarters";
function openBuilderModal(builderId) {
    var builder = globalBuilders.find(b => b.id === builderId);
    if (!builder) return;

    $('#builder-detail-title').text(builder.company_name);
    $('#builder-detail-completed').text(builder.completed);
    $('#builder-detail-rating').text(builder.rating);
    $('#builder-detail-desc').text(builder.desc);
    $('#builder-detail-img-box').html(`<img src="${builder.imageUrl}" alt="${builder.company_name}" style="width:100%; height:100%; object-fit:cover;">`);
    $('#hidden-builder-id').val(builder.id);

    openModal('builder-detail-modal');
}

function handleContactSubmit(event) {
    event.preventDefault();
    var name = $('#contact-sender-name').val().trim();
    var email = $('#contact-sender-email').val().trim();

    alert(`Message Sent!\n\nThank you ${name}. The property owner will contact you at ${email} shortly.`);
    closeModal('property-detail-modal');
    $('#contact-form-elements')[0].reset();
}

function handleBrokerContactSubmit(event) {
    event.preventDefault();
    var name = $('#broker-sender-name').val().trim();
    var email = $('#broker-sender-email').val().trim();
    var agency = $('#broker-detail-title').text();

    alert(`Message Sent!\n\nThank you ${name}. ${agency} team will contact you at ${email} shortly.`);
    closeModal('broker-detail-modal');
    $('#broker-contact-form-elements')[0].reset();
}

function handleBuilderContactSubmit(event) {
    event.preventDefault();
    var name = $('#builder-sender-name').val().trim();
    var email = $('#builder-sender-email').val().trim();
    var company = $('#builder-detail-title').text();

    alert(`Message Sent!\n\nThank you ${name}. ${company} corporate team will contact you at ${email} shortly.`);
    closeModal('builder-detail-modal');
    $('#builder-contact-form-elements')[0].reset();
}

// STEP 1: Workflow Entry
function openWorkflowStep1(intent) {
    currentWorkflow.intent = intent;
    currentWorkflow.propertyType = "";

    $('#workflow-intent-title').text(`${intent} a Property`);
    $('#workflow-intent-sub').text("Step 1: Choose which asset class you want to " + intent.toLowerCase());

    openModal('workflow-step1-modal');
}

function initWorkflowSelection() {
    $('.option-select-card').on('click', function() {
        var chosenType = $(this).data('type');
        currentWorkflow.propertyType = chosenType;
        
        closeModal('workflow-step1-modal');
        setTimeout(function() {
            openWorkflowStep2();
        }, 200);
    });
}

function openWorkflowStep2() {
    var intent = currentWorkflow.intent;
    var pType = currentWorkflow.propertyType;

    $('#workflow-params-form')[0].reset();
    $('#workflow-step2-title').text(`${intent} ${pType} Parameters`);
    
    if (intent === 'Rent') {
        $('#wf-price-label').text(`Maximum Monthly Rent Budget (INR) *`);
        $('#wf-submit-btn').val('Search Rentals');
        $('#wf-seller-addons').hide();
        $('#wf-seller-name, #wf-desc').removeAttr('required');
    } else if (intent === 'Buy') {
        $('#wf-price-label').text(`Maximum Property Budget Limit (INR) *`);
        $('#wf-submit-btn').val('Search Listings');
        $('#wf-seller-addons').hide();
        $('#wf-seller-name, #wf-desc').removeAttr('required');
    } else if (intent === 'Sell') {
        $('#wf-price-label').text(`Target Listing Price (INR) *`);
        $('#wf-submit-btn').val('Publish Property Listing');
        if (currentUser) {
            $('#wf-seller-name').val(currentUser.name);
        }
        $('#wf-seller-addons').show();
        $('#wf-seller-name, #wf-desc').attr('required', 'true');
    }

    openModal('workflow-step2-modal');
}

function handleWorkflowSubmit(event) {
    event.preventDefault();

    var localityVal = $('#wf-locality').val().trim();
    var priceVal = parseFloat($('#wf-price').val());
    var intent = currentWorkflow.intent;
    var pType = currentWorkflow.propertyType;

    if (!localityVal || isNaN(priceVal)) {
        alert("Please specify valid Locality and Budget parameter values.");
        return;
    }

    closeModal('workflow-step2-modal');

    if (intent === 'Buy' || intent === 'Rent') {
        executeDatabaseFilter(intent, pType, localityVal, priceVal);
    } else if (intent === 'Sell') {
        executeSellerListing(pType, localityVal, priceVal);
    }

    $('.side-nav ul li').removeClass('active');
    $('.side-nav ul li[data-section="home-section"]').addClass('active');
    $('.content-section').removeClass('active-section').hide();
    $('#home-section').fadeIn(350).addClass('active-section');
}

function executeDatabaseFilter(intent, type, locality, maxBudget) {
    var matches = globalProperties.filter(function(prop) {
        var matchesIntent = (prop.intent === intent);
        var matchesType = (prop.type === type);
        var matchesLocality = prop.locality.toLowerCase().includes(locality.toLowerCase());
        var matchesPrice = (prop.price <= maxBudget);
        return matchesIntent && matchesType && matchesLocality && matchesPrice;
    });

    $('#home-section .filter-info-banner').remove();
    
    var bannerHtml = `
        <div class="filter-info-banner">
            <div>🔍 Matching results for <strong>${type}s</strong> in <strong>${locality}</strong> (Max: ₹${maxBudget.toLocaleString('en-IN')})</div>
            <button class="btn-wire-dark" style="padding: 4px 10px; font-size:12px;" onclick="resetFilters()">Show All Feed</button>
        </div>
    `;
    
    $('#home-section').prepend(bannerHtml);
    renderPropertyCarousel(matches);
}

function resetFilters() {
    $('#home-section .filter-info-banner').remove();
    renderPropertyCarousel(globalProperties);
}

class PropertyListing {
    constructor(owner, isStudent, type, locality, price, desc) {
        this.id = globalProperties.length + 1;
        this.title = `Modern ${type} listed by ${owner}`;
        this.price = price;
        this.locality = locality;
        this.type = type;
        this.intent = "Buy";
        this.tag = isStudent ? "Emerging Localities" : "Family friendly";
        this.description = desc;
        this.imageUrl = "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&auto=format&fit=crop&q=80";
    }
}

function executeSellerListing(type, locality, price) {
    var ownerName = $('#wf-seller-name').val().trim();
    var isStudent = $('#wf-is-student').is(':checked');
    var description = $('#wf-desc').val().trim();

    var newProperty = new PropertyListing(ownerName, isStudent, type, locality, price, description);
    globalProperties.unshift(newProperty);
    renderPropertyCarousel(globalProperties);
    alert(`Success! Your ${type} in ${locality} has been published successfully.`);
}

// --- 9. Base Modal Controls ---
function openModal(modalId) {
    $('#' + modalId).css('display', 'flex').hide().fadeIn(200);
}

window.closeModal = closeModal;

function closeModal(modalId) {
    $('#' + modalId).fadeOut(150);
}

// --- 10. Dynamic User Authentication Flow ---
function handleSignup(event) {
    event.preventDefault();
    var name = $('#signup-name').val().trim();
    var email = $('#signup-email').val().trim();
    var role = $('#signup-role').val();

    currentUser = { name: name, email: email, role: role };
    updateUserSessionUI();
    closeModal('signup-modal');
    alert(`Account created successfully! Welcome, ${name}. Registered as: ${role}`);
}

function handleLogin(event) {
    event.preventDefault();
    var email = $('#login-email').val().trim();
    var name = email.split('@')[0];

    currentUser = { name: name, email: email, role: "User" };
    updateUserSessionUI();
    closeModal('login-modal');
    alert(`Welcome back, ${name}!`);
}

function handleLogoutWorkflow() {
    var conf = confirm("Are you sure you want to log out of Properia?");
    if (conf) {
        currentUser = null;
        updateUserSessionUI();
        
        $('.side-nav ul li').removeClass('active');
        $('.side-nav ul li[data-section="home-section"]').addClass('active');
        $('.content-section').removeClass('active-section').hide();
        $('#home-section').fadeIn(250).addClass('active-section');
        
        alert("Logged out successfully.");
    }
}

function updateUserSessionUI() {
    var authControls = $('#header-auth-controls');
    var logoutSidebarItem = $('#sidebar-logout-item');

    if (currentUser) {
        authControls.html(`
            <div style="display:flex; align-items:center; gap:15px;">
                <span style="font-weight:700; font-size:13px; border:2px solid #ffffff; padding:6px 12px; background-color:#c29b68; color:#ffffff; border-radius:4px;">👤 Hi, ${currentUser.name} (${currentUser.role || "User"})</span>
                <button class="btn-wire" style="padding: 6px 12px;" onclick="handleLogoutWorkflow()">Logout</button>
            </div>
        `);
        logoutSidebarItem.show();
    } else {
        authControls.html(`
            <button class="btn-wire" onclick="openModal('signup-modal')">Sign up</button>
            <button class="btn-wire" onclick="openModal('login-modal')">Log in</button>
        `);
        logoutSidebarItem.hide();
    }
}

// Share functions to global window
window.openModal = openModal;
window.handleSignup = handleSignup;
window.handleLogin = handleLogin;
window.handleLogoutWorkflow = handleLogoutWorkflow;
window.resetFilters = resetFilters;
window.openPropertyDetail = openPropertyDetail;
window.openBrokerModal = openBrokerModal;
window.openBuilderModal = openBuilderModal;
window.handleContactSubmit = handleContactSubmit;
window.handleBrokerContactSubmit = handleBrokerContactSubmit;
window.handleBuilderContactSubmit = handleBuilderContactSubmit;
window.handleWorkflowSubmit = handleWorkflowSubmit;
window.handleLocalityClick = handleLocalityClick;
