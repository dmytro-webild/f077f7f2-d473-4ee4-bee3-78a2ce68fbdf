"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Grid, Tag } from "lucide-react";

export default function ProductsPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="bounce-effect"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="mediumLarge"
      sizing="mediumLargeSizeLargeTitles"
      background="grid"
      cardStyle="glass-depth"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="glass"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          brandName="Kipchimatt Supermarket"
          logoSrc="http://img.b2bpic.net/free-vector/supermarket-logo_23-2148448613.jpg"
          logoAlt="Kipchimatt Supermarket Logo"
          navItems={[
            { name: "Home", id: "/" },
            { name: "Products", id: "/products" },
            { name: "Offers", id: "/offers" },
            { name: "About Us", id: "/about" },
            { name: "Contact", id: "/contact" },
          ]}
          button={{
            text: "WhatsApp Us",            href: "https://wa.me/254712345678"}}
        />
      </div>

      <div id="products-grid" data-section="products-grid">
        <ProductCardTwo
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          title="Our Full Product Range"
          description="Browse our extensive selection of fresh, quality products at unbeatable prices."
          textboxLayout="default"
          useInvertedBackground={false}
          tag="Shop All"
          tagIcon={Grid}
          products={[
            { id: "p-1", brand: "Kericho Fresh", name: "Assorted Fresh Produce", price: "KES 250", rating: 5, reviewCount: "100 reviews", imageSrc: "http://img.b2bpic.net/free-photo/top-view-food-group-arrangement_23-2149271025.jpg?_wi=2", imageAlt: "Assorted fresh produce" },
            { id: "p-2", brand: "Local Dairy", name: "Fresh Milk (1L)", price: "KES 100", rating: 4, reviewCount: "80 reviews", imageSrc: "http://img.b2bpic.net/free-photo/milk-cottage-cheese-dairy-products_23-2148211368.jpg?_wi=2", imageAlt: "Fresh milk carton" },
            { id: "p-3", brand: "Kipchimatt Bakery", name: "Artisan Bread Loaf", price: "KES 150", rating: 5, reviewCount: "120 reviews", imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-shopping-with-mask_23-2149445494.jpg?_wi=2", imageAlt: "Artisan bread loaf" },
            { id: "p-4", brand: "Butcher's Choice", name: "Premium Beef Cuts", price: "KES 600/kg", rating: 5, reviewCount: "70 reviews", imageSrc: "http://img.b2bpic.net/free-photo/food-set-onions-romero-meat-steak-salt-pepper-garlic-olive-oil-fork_346278-561.jpg", imageAlt: "Fresh beef cuts" },
            { id: "p-5", brand: "Thirsty Quencher", name: "Assorted Soft Drinks", price: "KES 180", rating: 4, reviewCount: "90 reviews", imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-candy-arrangement_23-2150897077.jpg?_wi=1", imageAlt: "Soft drinks selection" },
            { id: "p-6", brand: "Clean Home", name: "All-Purpose Cleaner", price: "KES 350", rating: 4, reviewCount: "60 reviews", imageSrc: "http://img.b2bpic.net/free-photo/front-view-ecological-zero-waster-concept_23-2148591722.jpg?_wi=2", imageAlt: "All-purpose cleaner bottle" },
            { id: "p-7", brand: "Care Essentials", name: "Family Toothpaste", price: "KES 200", rating: 4, reviewCount: "50 reviews", imageSrc: "http://img.b2bpic.net/free-photo/cute-little-dog-with-owners-pet-shop_23-2148872587.jpg?_wi=2", imageAlt: "Toothpaste tube" },
            { id: "p-8", brand: "Pantry Staples", name: "Long Grain Rice (2kg)", price: "KES 400", rating: 5, reviewCount: "110 reviews", imageSrc: "http://img.b2bpic.net/free-photo/various-raw-beans-lentils-rice-wooden-bowls_114579-30465.jpg?_wi=2", imageAlt: "Bag of long grain rice" },
            { id: "p-9", brand: "Frozen Goodies", name: "Frozen Mixed Vegetables", price: "KES 300", rating: 4, reviewCount: "40 reviews", imageSrc: "http://img.b2bpic.net/free-photo/assortment-frozen-healthy-food_23-2148969432.jpg", imageAlt: "Frozen mixed vegetables" },
          ]}
        />
      </div>

      <div id="products-promotions" data-section="products-promotions">
        <FeatureCardTwentyThree
          animationType="slide-up"
          title="Current Product Promotions"
          description="Check out these limited-time offers across various product categories!"
          textboxLayout="default"
          useInvertedBackground={false}
          tag="Hot Deals"
          tagIcon={Tag}
          features={[
            { id: "promo-1", title: "Beverage Bonanza", tags: ["Soft Drinks", "Juices"], imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-candy-arrangement_23-2150897077.jpg?_wi=2", imageAlt: "Soft drinks on sale" },
            { id: "promo-2", title: "Household Heroes", tags: ["Cleaning", "Laundry"], imageSrc: "http://img.b2bpic.net/free-photo/front-view-ecological-zero-waster-concept_23-2148591722.jpg?_wi=3", imageAlt: "Household cleaners" },
            { id: "promo-3", title: "Bakery BOGO", tags: ["Buy One Get One"], imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-shopping-with-mask_23-2149445494.jpg?_wi=3", imageAlt: "Bakery goods offer" },
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          columns={[
            { title: "Shop", items: [{ label: "Products", href: "/products" }, { label: "Offers", href: "/offers" }, { label: "Categories", href: "/products" }] },
            { title: "Kipchimatt", items: [{ label: "About Us", href: "/about" }, { label: "Our Values", href: "/about" }, { label: "Contact Us", href: "/contact" }] },
            { title: "Legal", items: [{ label: "Privacy Policy", href: "#" }, { label: "Terms of Service", href: "#" }] },
          ]}
          logoSrc="http://img.b2bpic.net/free-vector/supermarket-logo_23-2148448613.jpg"
          logoAlt="Kipchimatt Supermarket Logo"
          logoText="Kipchimatt Supermarket"
          copyrightText="© 2024 Kipchimatt Supermarket. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}