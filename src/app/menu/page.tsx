"use client";

import ReactLenis from "lenis/react";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import { ChefHat } from "lucide-react";

export default function MenuPage() {
  const menuItems = [
    {
      id: "1",      name: "Pad Thai",      price: "$16.95",      imageSrc: "http://img.b2bpic.net/free-photo/stir-noodles-fry-green-chinese_1203-5877.jpg?_wi=2",      imageAlt: "Pad Thai - Stir-fried noodles"
    },
    {
      id: "2",      name: "Green Curry",      price: "$18.95",      imageSrc: "http://img.b2bpic.net/free-photo/curry-pork-spicy_1388-222.jpg?_wi=2",      imageAlt: "Green Curry with chicken"
    },
    {
      id: "3",      name: "Tom Yum Soup",      price: "$14.95",      imageSrc: "http://img.b2bpic.net/free-photo/tom-yum-kung-thai-hot-spicy-soup-shrimp-with-lemon-grass-lemon-galangal-chilli-wooden-table-thailand-food_1150-21062.jpg?_wi=2",      imageAlt: "Tom Yum - Hot and sour soup"
    },
    {
      id: "4",      name: "Pad Krapow Moo",      price: "$17.95",      imageSrc: "http://img.b2bpic.net/free-photo/stir-fried-meat-with-basil-leaves-thai-food_1203-5877.jpg",      imageAlt: "Pad Krapow Moo - Basil pork stir-fry"
    },
    {
      id: "5",      name: "Massaman Curry",      price: "$19.95",      imageSrc: "http://img.b2bpic.net/free-photo/thai-massaman-curry-with-beef-peanuts_1203-5877.jpg",      imageAlt: "Massaman Curry - Rich and aromatic"
    },
    {
      id: "6",      name: "Pad See Ew",      price: "$16.95",      imageSrc: "http://img.b2bpic.net/free-photo/dark-soy-noodles-thai-stir-fry_1203-5877.jpg",      imageAlt: "Pad See Ew - Dark soy noodles"
    },
    {
      id: "7",      name: "Larb Gai",      price: "$15.95",      imageSrc: "http://img.b2bpic.net/free-photo/spicy-minced-chicken-salad_1203-5877.jpg",      imageAlt: "Larb Gai - Spicy minced chicken"
    },
    {
      id: "8",      name: "Satay Skewers",      price: "$12.95",      imageSrc: "http://img.b2bpic.net/free-photo/grilled-meat-skewers-peanut-sauce_1203-5877.jpg",      imageAlt: "Satay Skewers - Grilled with peanut sauce"
    },
    {
      id: "9",      name: "Spring Rolls",      price: "$8.95",      imageSrc: "http://img.b2bpic.net/free-photo/crispy-spring-rolls-sweet-sauce_1203-5877.jpg",      imageAlt: "Spring Rolls - Crispy appetizer"
    },
    {
      id: "10",      name: "Green Papaya Salad",      price: "$13.95",      imageSrc: "http://img.b2bpic.net/free-photo/som-tam-green-papaya-salad_1203-5877.jpg",      imageAlt: "Green Papaya Salad - Som Tam"
    },
    {
      id: "11",      name: "Mango Sticky Rice",      price: "$9.95",      imageSrc: "http://img.b2bpic.net/free-photo/mango-sticky-rice-dessert_1203-5877.jpg",      imageAlt: "Mango Sticky Rice - Thai dessert"
    },
    {
      id: "12",      name: "Thai Iced Tea",      price: "$5.95",      imageSrc: "http://img.b2bpic.net/free-photo/thai-iced-tea-traditional_1203-5877.jpg",      imageAlt: "Thai Iced Tea - Refreshing beverage"
    }
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="medium"
      sizing="mediumLarge"
      background="floatingGradient"
      cardStyle="glass-elevated"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="layered"
      headingFontWeight="semibold"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarLayoutFloatingInline
            brandName="Baan Mu"
            navItems={[
              { name: "Home", id: "/" },
              { name: "Menu", id: "/menu" },
              { name: "About", id: "about" },
              { name: "Reviews", id: "testimonial" },
              { name: "Contact", id: "contact" }
            ]}
            button={{
              text: "Reserve Now",              href: "https://www.opentable.com"
            }}
          />
        </div>

        <div id="menu" data-section="menu">
          <ProductCardOne
            title="Full Menu"
            description="Explore our complete selection of authentic Thai dishes, from traditional favorites to signature creations. Each item is carefully prepared with fresh ingredients and authentic techniques."
            tag="Chef's Selection"
            tagIcon={ChefHat}
            tagAnimation="slide-up"
            textboxLayout="default"
            useInvertedBackground={false}
            products={menuItems}
            gridVariant="four-items-2x2-equal-grid"
            animationType="slide-up"
            buttons={[
              { text: "Reserve a Table", href: "https://www.opentable.com" }
            ]}
            buttonAnimation="slide-up"
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterLogoReveal
            logoText="Baan Mu"
            leftLink={{ text: "Privacy Policy", href: "#" }}
            rightLink={{ text: "Contact Us", href: "mailto:hello@baanmu.com" }}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
