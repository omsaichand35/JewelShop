-- ==========================================
-- Maison Luxe Fine Jewelry - MS SQL Server DDL Schema
-- ==========================================

-- 1. Create Jewelry Items Table
CREATE TABLE JewelryItems (
    id NVARCHAR(100) PRIMARY KEY,
    name NVARCHAR(255) NOT NULL,
    category NVARCHAR(100) NOT NULL,
    price DECIMAL(18, 2) NOT NULL,
    image NVARCHAR(MAX) NOT NULL,
    description NVARCHAR(MAX) NULL,
    metal NVARCHAR(100) NOT NULL,
    gemstone NVARCHAR(100) NOT NULL,
    carats DECIMAL(10, 4) NOT NULL,
    
    -- Nested Specs (Flattened for SQL representation)
    spec_metal NVARCHAR(100) NULL,
    spec_stone NVARCHAR(100) NULL,
    spec_clarity NVARCHAR(100) NULL,
    spec_color NVARCHAR(100) NULL,
    spec_sku NVARCHAR(100) NULL,
    
    -- Dynamic Pricing Specs
    use_dynamic_pricing BIT NOT NULL DEFAULT 1,
    metal_type NVARCHAR(50) NULL, -- 'gold' | 'silver' | 'platinum' | 'none'
    metal_grams DECIMAL(10, 4) NULL,
    gem_type NVARCHAR(50) NULL,  -- 'diamond' | 'emerald' | 'sapphire' | 'ruby' | 'none'
    gem_carats DECIMAL(10, 4) NULL,
    making_charges DECIMAL(18, 2) NULL,
    
    -- Custom Product Specifications
    purity NVARCHAR(100) NULL,
    weight_grams DECIMAL(10, 4) NULL,
    stone_details NVARCHAR(MAX) NULL,
    occasion NVARCHAR(100) NULL,
    size NVARCHAR(50) NULL,
    availability BIT NOT NULL DEFAULT 1
);

-- 2. Create Commodity Rates Table
CREATE TABLE CommodityRates (
    id NVARCHAR(50) PRIMARY KEY DEFAULT 'current_rates',
    gold DECIMAL(18, 4) NOT NULL,
    silver DECIMAL(18, 4) NOT NULL,
    platinum DECIMAL(18, 4) NOT NULL,
    diamond DECIMAL(18, 4) NOT NULL,
    emerald DECIMAL(18, 4) NOT NULL,
    sapphire DECIMAL(18, 4) NOT NULL,
    ruby DECIMAL(18, 4) NOT NULL,
    last_updated DATETIME2 NOT NULL DEFAULT GETDATE()
);

-- 3. Create User Accounts Table
CREATE TABLE UserAccounts (
    id NVARCHAR(100) PRIMARY KEY,
    name NVARCHAR(255) NOT NULL,
    mobile NVARCHAR(50) NOT NULL,
    email NVARCHAR(255) NOT NULL UNIQUE,
    address NVARCHAR(MAX) NOT NULL,
    password NVARCHAR(255) NULL, -- Optional if local password active
    created_at DATETIME2 NOT NULL DEFAULT GETDATE()
);

-- 4. Create Orders Table
CREATE TABLE Orders (
    id NVARCHAR(100) PRIMARY KEY,
    user_id NVARCHAR(100) NOT NULL,
    customer_name NVARCHAR(255) NOT NULL,
    customer_email NVARCHAR(255) NOT NULL,
    customer_mobile NVARCHAR(50) NOT NULL,
    total DECIMAL(18, 2) NOT NULL,
    address NVARCHAR(MAX) NOT NULL,
    payment_method NVARCHAR(50) NOT NULL, -- 'card' | 'wire' | 'cod'
    status NVARCHAR(50) NOT NULL,         -- 'Pending' | 'Approved' | 'Packed' | 'Delivered' | 'Cancelled'
    date_placed NVARCHAR(100) NOT NULL,   -- String display representation
    created_at DATETIME2 NOT NULL DEFAULT GETDATE(),
    CONSTRAINT FK_Orders_Users FOREIGN KEY (user_id) REFERENCES UserAccounts(id) ON DELETE CASCADE
);

-- 5. Create Order Items Table
CREATE TABLE OrderItems (
    id INT IDENTITY(1,1) PRIMARY KEY,
    order_id NVARCHAR(100) NOT NULL,
    product_id NVARCHAR(100) NOT NULL,
    name NVARCHAR(255) NOT NULL,
    price DECIMAL(18, 2) NOT NULL,
    image NVARCHAR(MAX) NOT NULL,
    quantity INT NOT NULL,
    engraving NVARCHAR(255) NULL,
    CONSTRAINT FK_OrderItems_Orders FOREIGN KEY (order_id) REFERENCES Orders(id) ON DELETE CASCADE
);

-- 6. Create Feedback Table
CREATE TABLE Feedback (
    id NVARCHAR(100) PRIMARY KEY,
    customer_name NVARCHAR(255) NOT NULL,
    customer_email NVARCHAR(255) NOT NULL,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    review NVARCHAR(MAX) NOT NULL,
    image_url NVARCHAR(MAX) NULL,
    suggestions NVARCHAR(MAX) NULL,
    status NVARCHAR(50) NOT NULL DEFAULT 'Pending', -- 'Pending' | 'Approved' | 'Rejected'
    reply NVARCHAR(MAX) NULL,
    date_submitted NVARCHAR(100) NOT NULL,
    created_at DATETIME2 NOT NULL DEFAULT GETDATE()
);

-- Seed Initial Data for SQL Server
INSERT INTO CommodityRates (id, gold, silver, platinum, diamond, emerald, sapphire, ruby)
VALUES ('current_rates', 78.50, 1.25, 42.80, 3500.00, 1800.00, 1500.00, 2200.00);
