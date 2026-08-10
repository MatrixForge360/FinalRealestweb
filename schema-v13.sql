-- ==========================================
-- PROPERIA REAL ESTATE DATABASE BLUEPRINT (v13)
-- Theme: Slate Charcoal Navy and Champagne Gold Palette
-- Styled in Royal Blue & White Palette
-- Optimized for Bangalore City Localization
-- Includes 20 relational properties, 8 brokers, and 8 builders
-- ==========================================

-- 1. Users & Authentication Accounts (Buyers & Sellers)
CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('Buyer', 'Seller') NOT NULL DEFAULT 'Buyer',
    is_student BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user_email (email),
    INDEX idx_user_role (role)
);

-- 2. Brokers Registry (With Image Asset links)
CREATE TABLE brokers (
    broker_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    agency_name VARCHAR(100) NOT NULL,
    rating DECIMAL(2,1) DEFAULT 5.0,
    image_url VARCHAR(255),
    INDEX idx_broker_rating (rating)
);

-- 3. Builders Registry (With Image Asset links)
CREATE TABLE builders (
    builder_id INT AUTO_INCREMENT PRIMARY KEY,
    company_name VARCHAR(100) NOT NULL,
    projects_completed INT DEFAULT 0,
    rating DECIMAL(2,1) DEFAULT 5.0,
    image_url VARCHAR(255),
    INDEX idx_builder_rating (rating)
);

-- 4. Properties Listings (Representing Flat, Villa, and Bungalow in Bangalore)
CREATE TABLE properties (
    property_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    price DECIMAL(12,2) NOT NULL, -- Handles multi-million valuation structures
    locality VARCHAR(100) NOT NULL, -- e.g., 'Indiranagar', 'Jayanagar', 'Whitefield'
    property_type ENUM('Flat', 'Villa', 'Bungalow') NOT NULL,
    listing_intent ENUM('Buy', 'Rent') NOT NULL DEFAULT 'Buy',
    category_tag ENUM('Family friendly', 'Transport friendly', 'Luxury Residentials', 'Emerging Localities') NOT NULL,
    description TEXT,
    image_url VARCHAR(255),
    owner_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (owner_id) REFERENCES users(user_id) ON DELETE SET NULL,
    INDEX idx_prop_search (listing_intent, property_type, locality, price)
);

-- 5. Contact Inquiries & Direct Messaging Logs
CREATE TABLE inquiries (
    inquiry_id INT AUTO_INCREMENT PRIMARY KEY,
    property_id INT NOT NULL,
    sender_name VARCHAR(100) NOT NULL,
    sender_email VARCHAR(100) NOT NULL,
    message TEXT NOT NULL,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (property_id) REFERENCES properties(property_id) ON DELETE CASCADE
);

-- ==========================================
-- SEED DATA CORRESPONDING TO APP WORKSPACE STATE (v11)
-- ==========================================

-- Populate Brokers (8 entries)
INSERT INTO brokers (name, agency_name, rating, image_url) VALUES 
('Rahul Sharma', 'Royale Realty Solutions', 4.9, 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80'),
('Aditi Rao', 'Bangalore Elite Estates', 4.5, 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'),
('Amit Patel', 'Koramangala Property Finder', 4.7, 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80'),
('Sameer Joshi', 'Prime Prime Realtors', 4.8, 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80'),
('Priya Naidu', 'Deccan Homes Agency', 4.6, 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80'),
('Karthik Raj', 'Garden City Realty', 4.4, 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'),
('Meera Nair', 'Silicon Valley Brokerage', 4.7, 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'),
('Vikram Gowda', 'Namma Bengaluru Properties', 4.9, 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80');

-- Populate Builders with corrected company_name column matching application structures (8 entries)
INSERT INTO builders (company_name, projects_completed, rating, image_url) VALUES 
('Godrej Properties', 34, 4.9, 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=150&auto=format&fit=crop&q=80'),
('Kolte Patil Developers', 22, 4.4, 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=150&auto=format&fit=crop&q=80'),
('Puravankara Projects', 45, 4.8, 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=150&auto=format&fit=crop&q=80'),
('Sobha Limited', 52, 4.9, 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=150&auto=format&fit=crop&q=80'),
('Prestige Group', 88, 4.9, 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=150&auto=format&fit=crop&q=80'),
('Brigade Group', 65, 4.7, 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=150&auto=format&fit=crop&q=80'),
('Salarpuria Sattva', 40, 4.6, 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=150&auto=format&fit=crop&q=80'),
('Shriram Properties', 30, 4.3, 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=150&auto=format&fit=crop&q=80');

-- Populate Bangalore Properties (Exactly 20 descriptive items matching the application datasets)
INSERT INTO properties (title, price, locality, property_type, listing_intent, category_tag, description, image_url) VALUES
('Ultra-Luxury 3 BHK Penthouse', 22000000, 'Indiranagar', 'Flat', 'Buy', 'Luxury Residentials', 'Breathtaking deck views of Indiranagar''s canopy, private rooftop terrace garden, personal elevator, smart automation.', 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&auto=format&fit=crop&q=80'),
('Spacious 4 BHK Presidential Villa', 45000000, 'Indiranagar', 'Villa', 'Buy', 'Luxury Residentials', 'Premium independent villa with private swimming pool, landscaped lawn, high-tech secure double garage in Indiranagar''s elite residential zone.', 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&auto=format&fit=crop&q=80'),
('Modern 3 BHK Luxury Apartment', 18000000, 'Indiranagar', 'Flat', 'Buy', 'Luxury Residentials', 'Architect-designed flat with Italian marble flooring, built-in German appliances, and double-height ceiling balcony.', 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&auto=format&fit=crop&q=80'),
('Classic 2 BHK Family Apartment', 8500000, 'Jayanagar', 'Flat', 'Buy', 'Family friendly', 'Excellent cross-ventilation, separate puja room, solid teak woodwork, walking distance to Jayanagar 4th Block complex and premier schools.', 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400&auto=format&fit=crop&q=80'),
('Premium 3 BHK Residential Flat', 15000000, 'Jayanagar', 'Flat', 'Buy', 'Family friendly', 'Located in a serene tree-lined lane. Features spacious bedrooms, modular kitchen with piped gas, water harvesting, and 24/7 security.', 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&auto=format&fit=crop&q=80'),
('Independent 4 BHK Family Bungalow', 28000000, 'Jayanagar', 'Bungalow', 'Buy', 'Family friendly', 'Beautiful multi-generation bungalow with small ornamental garden, spacious sit-out, modern amenities, and peaceful environment.', 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=400&auto=format&fit=crop&q=80'),
('Cozy 1 BHK Tech-Professional Flat', 35000, 'Koramangala', 'Flat', 'Rent', 'Transport friendly', 'Fully furnished 1 BHK perfect for young professionals. High-speed fiber internet, central location, excellent bus and metro feeder connectivity.', 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&auto=format&fit=crop&q=80'),
('Premium 2 BHK Transit Flat', 45000, 'Koramangala', 'Flat', 'Rent', 'Transport friendly', 'Excellent apartment located near major inner ring roads, directly accessible to corporate hubs. Secure parking space.', 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&auto=format&fit=crop&q=80'),
('Modern 3 BHK Koramangala Flat', 11000000, 'Koramangala', 'Flat', 'Buy', 'Transport friendly', 'Sunlit spacious flat in Koramangala 3rd block. Dedicated double-stack car park, close to top dining hubs and public transit.', 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&auto=format&fit=crop&q=80'),
('High-Rise 2 BHK IT Apartment', 7500000, 'Whitefield', 'Flat', 'Buy', 'Emerging Localities', 'Modern modular apartment close to major tech parks (ITPB). Features club membership, squash courts, and robust security.', 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=400&auto=format&fit=crop&q=80'),
('Sleek 3 BHK Luxury Penthouse', 14000000, 'Whitefield', 'Flat', 'Buy', 'Emerging Localities', 'Fabulous double-height penthouse with panoramic skyline view, private workspace studio, and top-tier finishes in the heart of Whitefield IT zone.', 'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=400&auto=format&fit=crop&q=80'),
('Contemporary 4 BHK Gated Villa', 31000000, 'Whitefield', 'Villa', 'Buy', 'Emerging Localities', 'Eco-friendly, vastu-compliant premium villa featuring modular kitchen systems, solar panel grid, and private backyard inside a green gated society.', 'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=400&auto=format&fit=crop&q=80'),
('Compact Smart Student Studio', 12000, 'Electronic City', 'Flat', 'Rent', 'Emerging Localities', 'Cozy student or trainee studio apartment, highly connected to Electronic City Phase 1 enterprise centers. In-unit washing unit.', 'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=400&auto=format&fit=crop&q=80'),
('Sleek 2 BHK Gated Community Flat', 5500000, 'Electronic City', 'Flat', 'Buy', 'Emerging Localities', 'Excellent value 2 BHK with full community pool and gymnasium amenities. Fully gated, backup power, water filtration plant.', 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&auto=format&fit=crop&q=80'),
('Premium 3 BHK Modern Apartment', 8000000, 'Electronic City', 'Flat', 'Buy', 'Emerging Localities', 'Spacious flat located in Electronic City phase 2. Designed for technology professionals with high safety measures and play area.', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&auto=format&fit=crop&q=80'),
('Exquisite 4 BHK Heritage Mansion', 65000000, 'Sadashivanagar', 'Bungalow', 'Buy', 'Luxury Residentials', 'A gorgeous luxury heritage estate in Sadashivanagar. Majestic pillars, tall ceilings, private landscaped courtyard and historic charm.', 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&auto=format&fit=crop&q=80'),
('Executive 3 BHK Residential Flat', 12000000, 'HSR Layout', 'Flat', 'Buy', 'Family friendly', 'Highly demanded flat in HSR Sector 2. Quiet neighborhood, multiple local parks nearby, solar water heaters, modular modular wardrobes.', 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&auto=format&fit=crop&q=80'),
('Cozy 2 BHK Traditional House', 9500000, 'Malleshwaram', 'Bungalow', 'Buy', 'Family friendly', 'Independent single-floor house reflecting traditional Bangalore architecture. Close to temples, flower markets, and schools.', 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=400&auto=format&fit=crop&q=80'),
('Luxury 3 BHK Lake-View Apartment', 16000000, 'Hebbal', 'Flat', 'Buy', 'Luxury Residentials', 'Breathtaking views of Hebbal Lake. High floor, massive French window balconies, and premium multi-facility community clubhouse access.', 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&auto=format&fit=crop&q=80'),
('Cozy 2 BHK IT Executive Rental', 28000, 'Bellandur', 'Flat', 'Rent', 'Transport friendly', 'Semi-furnished apartment located inside an IT corridor. Gated parking, continuous water supply, and easy transport access.', 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&auto=format&fit=crop&q=80');
