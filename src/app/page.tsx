"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Sparkles, BadgePercent, ShoppingCart } from "lucide-react";

export default function HomePage() {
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

      <div id="hero" data-section="hero">
        <HeroSplitTestimonial
          title="Your Favourite Shop in Kericho"
          description="Discover fresh produce, daily essentials, and unbeatable offers right here in Kericho. Quality you can trust, prices you'll love."
          background={{ variant: "radial-gradient" }}
          testimonials={[
            { id: "1", name: "Mercy A.", handle: "@mercy_a", testimonial: "Kipchimatt always has the freshest greens! Shopping here is a delight.", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/young-woman-walking-through-neighborhood_23-2149410309.jpg?_wi=1", imageAlt: "Customer Mercy A." },
            { id: "2", name: "John K.", handle: "@john_k", testimonial: "Great prices and friendly staff. It's truly the heart of shopping in Kericho.", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/group-pretty-teenagers-cheerleader-uniforms_23-2149111121.jpg?_wi=1", imageAlt: "Customer John K." },
            { id: "3", name: "Sarah W.", handle: "@sarah_w", testimonial: "I love the variety of products and the easy layout. Always find what I need!", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/man-photographing-woman-with-salad-leaf-head_23-2148114096.jpg?_wi=1", imageAlt: "Customer Sarah W." },
            { id: "4", name: "David M.", handle: "@david_m", testimonial: "From grains to personal care, Kipchimatt has everything. Highly recommend!", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/black-businessman-happy-expression_1194-2639.jpg?_wi=1", imageAlt: "Customer David M." },
            { id: "5", name: "Akinyi P.", handle: "@akinyi_p", testimonial: "Karibu Kipchimatt indeed! It feels like coming home every time I visit.", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/women-having-fun-after-shopping-laughing-looking-camera_23-2148150049.jpg?_wi=1", imageAlt: "Customer Akinyi P." },
          ]}
          testimonialRotationInterval={5000}
          useInvertedBackground={false}
          tag="Fresh. Local. Yours."
          tagIcon={Sparkles}
          mediaAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/supermarket-banner-with-food_23-2149500982.jpg"
          imageAlt="A vibrant and clean supermarket aisle with fresh produce"
          buttons={[
            { text: "See Weekly Offers", href: "/offers" },
            { text: "Our Location", href: "/contact" },
          ]}
          avatars={[
            { src: "http://img.b2bpic.net/free-photo/young-woman-walking-through-neighborhood_23-2149410309.jpg", alt: "Mercy A." },
            { src: "http://img.b2bpic.net/free-photo/group-pretty-teenagers-cheerleader-uniforms_23-2149111121.jpg", alt: "John K." },
            { src: "http://img.b2bpic.net/free-photo/man-photographing-woman-with-salad-leaf-head_23-2148114096.jpg", alt: "Sarah W." },
            { src: "http://img.b2bpic.net/free-photo/black-businessman-happy-expression_1194-2639.jpg", alt: "David M." },
          ]}
          avatarText="Join our happy customers!"
        />
      </div>

      <div id="about-teaser" data-section="about-teaser">
        <InlineImageSplitTextAbout
          heading={[
            { type: "text", content: "Rooted in Kericho, Serving You Daily" },
            { type: "image", src: "http://img.b2bpic.net/free-photo/close-up-women-doing-their-groceries_23-2149284866.jpg", alt: "Happy customers and staff at Kipchimatt Supermarket" },
          ]}
          useInvertedBackground={false}
          buttons={[{ text: "Learn Our Story", href: "/about" }]}
        />
      </div>

      <div id="featured-offers" data-section="featured-offers">
        <FeatureCardTwentyThree
          animationType="slide-up"
          title="Weekly Super Savers"
          description="Don't miss out on these incredible deals, hand-picked fresh for you!"
          textboxLayout="default"
          useInvertedBackground={false}
          tag="Special Offers"
          tagIcon={BadgePercent}
          features={[
            { id: "deal-1", title: "Fresh Garden Produce", tags: ["Vegetables", "Fruits"], imageSrc: "http://img.b2bpic.net/free-photo/vegetable-composition-with-slate-basket_23-2147681827.jpg", imageAlt: "Assorted fresh vegetables" },
            { id: "deal-2", title: "Dairy Delights Discount", tags: ["Milk", "Yogurt"], imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-frame-with-dairy-products_23-2148601699.jpg", imageAlt: "Dairy products on sale" },
            { id: "deal-3", title: "Bakery Fresh Deals", tags: ["Bread", "Pastries"], imageSrc: "http://img.b2bpic.net/free-photo/top-view-breads-as-vietnamese-french-seeded-baguettes-black-bread-plaid-cloth-wooden-background-with-copy-space_141793-11604.jpg", imageAlt: "Freshly baked bread" },
          ]}
        />
      </div>

      <div id="product-categories" data-section="product-categories">
        <ProductCardTwo
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          title="Explore Our Categories"
          description="Find everything you need, from farm to pantry, all under one roof."
          textboxLayout="default"
          useInvertedBackground={false}
          tag="Shop Now"
          tagIcon={ShoppingCart}
          products={[
            { id: "cat-1", brand: "Fresh Harvest", name: "Fresh Produce", price: "From KES 50", rating: 5, reviewCount: "1.2K reviews", imageSrc: "http://img.b2bpic.net/free-photo/top-view-food-group-arrangement_23-2149271025.jpg?_wi=1", imageAlt: "Vibrant fresh fruits and vegetables" },
            { id: "cat-2", brand: "Daily Dairy", name: "Dairy & Alternatives", price: "From KES 80", rating: 4, reviewCount: "900 reviews", imageSrc: "http://img.b2bpic.net/free-photo/milk-cottage-cheese-dairy-products_23-2148211368.jpg?_wi=1", imageAlt: "Assorted dairy products" },
            { id: "cat-3", brand: "Our Bakery", name: "Freshly Baked Goods", price: "From KES 30", rating: 5, reviewCount: "1.5K reviews", imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-shopping-with-mask_23-2149445494.jpg?_wi=1", imageAlt: "Variety of freshly baked bread" },
            { id: "cat-4", brand: "Essential Eats", name: "Grains & Staples", price: "From KES 120", rating: 4, reviewCount: "750 reviews", imageSrc: "http://img.b2bpic.net/free-photo/various-raw-beans-lentils-rice-wooden-bowls_114579-30465.jpg?_wi=1", imageAlt: "Bags of rice and grains" },
            { id: "cat-5", brand: "Home Care", name: "Household Essentials", price: "From KES 100", rating: 4, reviewCount: "600 reviews", imageSrc: "http://img.b2bpic.net/free-photo/front-view-ecological-zero-waster-concept_23-2148591722.jpg?_wi=1", imageAlt: "Cleaning supplies" },
            { id: "cat-6", brand: "Self Care", name: "Personal Care", price: "From KES 70", rating: 4, reviewCount: "500 reviews", imageSrc: "http://img.b2bpic.net/free-photo/cute-little-dog-with-owners-pet-shop_23-2148872587.jpg?_wi=1", imageAlt: "Personal hygiene products" },
          ]}
        />
      </div>

      <div id="testimonials-home" data-section="testimonials-home">
        <TestimonialCardOne
          testimonials={[
            { id: "1", name: "Mercy A.", role: "Local Resident", company: "Kericho", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/young-woman-walking-through-neighborhood_23-2149410309.jpg?_wi=2", imageAlt: "Mercy A." },
            { id: "2", name: "John K.", role: "Small Business Owner", company: "Kericho", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/group-pretty-teenagers-cheerleader-uniforms_23-2149111121.jpg?_wi=2", imageAlt: "John K." },
            { id: "3", name: "Sarah W.", role: "Homemaker", company: "Kericho", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/man-photographing-woman-with-salad-leaf-head_23-2148114096.jpg?_wi=2", imageAlt: "Sarah W." },
            { id: "4", name: "David M.", role: "Community Leader", company: "Kericho", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/black-businessman-happy-expression_1194-2639.jpg?_wi=2", imageAlt: "David M." },
            { id: "5", name: "Akinyi P.", role: "Retired Teacher", company: "Kericho", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/women-having-fun-after-shopping-laughing-looking-camera_23-2148150049.jpg?_wi=2", imageAlt: "Akinyi P." },
          ]}
          carouselMode="buttons"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          title="What Our Customers Say"
          description="Hear from our happy Kericho shoppers about their Kipchimatt experience."
          textboxLayout="default"
          useInvertedBackground={false}
          tag="Customer Reviews"
        />
      </div>

      <div id="contact-home" data-section="contact-home">
        <ContactSplit
          tag="Get in Touch"
          title="Connect with Kipchimatt"
          description="Have a question or need directions? We're here to help!"
          background={{ variant: "plain" }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/boston-city-aerial-view-with-urban-buildings-highway_649448-1027.jpg"
          imageAlt="Map of Kericho showing supermarket location"
          mediaAnimation="opacity"
          inputPlaceholder="Enter your email for updates"
          buttonText="Subscribe"
          termsText="By subscribing, you agree to receive promotional emails from Kipchimatt."
          buttons={[
            { text: "Call Us: +254 712 345678", href: "tel:+254712345678" },
            { text: "WhatsApp Us", href: "https://wa.me/254712345678" },
            { text: "Get Directions", href: "https://maps.app.goo.gl/example" },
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