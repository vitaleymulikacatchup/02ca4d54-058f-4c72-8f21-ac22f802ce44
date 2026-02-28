"use client";

import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroBillboardDashboard from '@/components/sections/hero/HeroBillboardDashboard';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import { Sparkles, Mail, MapPin, Clock } from "lucide-react";
import Image from 'next/image';

export default function HomePage() {
  const galleryImages = [
    {
      id: '1',
      src: 'https://images.unsplash.com/photo-1504674900152-b8b27e3dcded?w=600&h=400&fit=crop',
      alt: 'Restaurant interior ambiance'
    },
    {
      id: '2',
      src: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop',
      alt: 'Signature dish plating'
    },
    {
      id: '3',
      src: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&h=400&fit=crop',
      alt: 'Fine dining experience'
    },
    {
      id: '4',
      src: 'https://images.unsplash.com/photo-1495195134817-aeb325ef3c27?w=600&h=400&fit=crop',
      alt: 'Chef preparing signature dishes'
    },
    {
      id: '5',
      src: 'https://images.unsplash.com/photo-1504674900152-b8b27e3dcded?w=600&h=400&fit=crop',
      alt: 'Elegant table setting'
    },
    {
      id: '6',
      src: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop',
      alt: 'Appetizer showcase'
    }
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="medium"
      background="aurora"
      cardStyle="glass-elevated"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="Baan Mu"
          navItems={[
            { name: "Home", id: "/" },
            { name: "Menu", id: "/menu" },
            { name: "Gallery", id: "gallery" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Reserve Now",            href: "https://www.opentable.com"
          }}
        />
      </div>

      <div id="gallery" data-section="gallery" className="relative w-full py-16 md:py-24">
        <div className="mx-auto px-4 md:px-8 max-w-7xl">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Gallery & Ambiance</h2>
            <p className="text-lg text-foreground/75 max-w-2xl">Experience the warmth and elegance of our restaurant through our signature dishes and inviting atmosphere.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image) => (
              <div key={image.id} className="relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 aspect-video group">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardDashboard
          background={{ variant: 'radial-gradient' }}
          tag="Welcome"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          title="Authentic Thai Cuisine"
          description="Experience the bold flavors and aromatic spices of traditional Thai cooking in an elegant setting."
          buttons={[
            { text: "View Menu", href: "/menu" },
            { text: "Reserve Table", href: "https://www.opentable.com" }
          ]}
          buttonAnimation="slide-up"
          dashboard={{
            title: "Today's Specials",            logoIcon: Sparkles,
            imageSrc: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100&h=100&fit=crop",            searchPlaceholder: "Search dishes...",            buttons: [
              { text: "Make Reservation", href: "https://www.opentable.com" },
              { text: "Call Us", href: "tel:+1234567890" }
            ],
            sidebarItems: [
              { icon: MapPin, active: true },
              { icon: Clock },
              { icon: Mail }
            ],
            stats: [
              { title: "Dishes", values: [45, 52, 58], description: "In rotation" },
              { title: "Diners", values: [120, 180, 220], description: "Daily average" },
              { title: "Rating", values: [4.8, 4.9, 5.0], description: "Customer satisfaction" }
            ],
            chartTitle: "Weekly Visitors",            chartData: [
              { value: 65 },
              { value: 75 },
              { value: 85 },
              { value: 70 },
              { value: 90 }
            ],
            listTitle: "Popular Orders",            listItems: [
              { icon: Sparkles, title: "Pad Thai Supreme", status: "Most Popular" },
              { icon: Sparkles, title: "Green Curry Delight", status: "Chef's Pick" },
              { icon: Sparkles, title: "Tom Yum Sensation", status: "Trending" }
            ]
          }}
        />
      </div>

      <div id="featured" data-section="featured">
        <ProductCardTwo
          title="Featured Dishes"
          description="Discover our carefully curated selection of signature dishes that showcase the heart of Thai cuisine."
          tag="Chef's Selection"
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          products={[
            {
              id: "1",              brand: "Baan Mu",              name: "Pad Thai",              price: "$16.95",              rating: 5,
              reviewCount: "2.3k",              imageSrc: "https://images.unsplash.com/photo-1569718212e3-3a95db8f5e6a?w=500&h=500&fit=crop",              imageAlt: "Pad Thai - Stir-fried noodles"
            },
            {
              id: "2",              brand: "Baan Mu",              name: "Green Curry",              price: "$18.95",              rating: 5,
              reviewCount: "1.9k",              imageSrc: "https://images.unsplash.com/photo-1609501676725-7186f017a4b7?w=500&h=500&fit=crop",              imageAlt: "Green Curry with chicken"
            },
            {
              id: "3",              brand: "Baan Mu",              name: "Tom Yum Soup",              price: "$14.95",              rating: 5,
              reviewCount: "1.7k",              imageSrc: "https://images.unsplash.com/photo-1567299886990-51e3b2db2a57?w=500&h=500&fit=crop",              imageAlt: "Tom Yum - Hot and sour soup"
            },
            {
              id: "4",              brand: "Baan Mu",              name: "Massaman Curry",              price: "$17.95",              rating: 4,
              reviewCount: "1.5k",              imageSrc: "https://images.unsplash.com/photo-1535519227936-287u8e78c40f?w=500&h=500&fit=crop",              imageAlt: "Massaman Curry with beef"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          buttons={[
            { text: "View Full Menu", href: "/menu" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCTA
          tag="Get in Touch"
          tagIcon={Mail}
          tagAnimation="slide-up"
          title="Ready to Experience Authentic Thai Cuisine?"
          description="Reserve your table today and join us for an unforgettable dining experience. Our team looks forward to welcoming you."
          buttons={[
            { text: "Reserve Now", href: "https://www.opentable.com" },
            { text: "Contact Us", href: "mailto:hello@baanmu.com" }
          ]}
          buttonAnimation="slide-up"
          background={{ variant: 'radial-gradient' }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="https://images.unsplash.com/photo-1504674900152-b8b27e3dcded?w=1920&h=400&fit=crop"
          imageAlt="Restaurant ambiance"
          columns={[
            {
              title: "Restaurant",              items: [
                { label: "About Us", href: "#" },
                { label: "Our Menu", href: "/menu" },
                { label: "Gallery", href: "#gallery" }
              ]
            },
            {
              title: "Dining",              items: [
                { label: "Reserve Table", href: "https://www.opentable.com" },
                { label: "Private Events", href: "#" },
                { label: "Catering", href: "#" }
              ]
            },
            {
              title: "Connect",              items: [
                { label: "Contact Us", href: "mailto:hello@baanmu.com" },
                { label: "Hours", href: "#" },
                { label: "Location", href: "#" }
              ]
            }
          ]}
          logoText="Baan Mu"
          copyrightText="© 2025 Baan Mu. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}