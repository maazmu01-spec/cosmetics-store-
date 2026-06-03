require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/cosmetics-store';

const products = [
  // --- FACE (8 Products) ---
  {
    name: "Luminous Silk Foundation",
    description: "Flawless, glowing coverage for a second-skin finish.",
    price: 45.00,
    imageUrl: "/images/foundation_demo_1776938098507.png",
    category: "Face",
    stockCount: 30,
  },
  {
    name: "Radiant Rose Blush",
    description: "A silky powder blush for a natural, healthy flush.",
    price: 28.00,
    imageUrl: "/images/blush_demo.png",
    category: "Face",
    stockCount: 40,
  },
  {
    name: "Translucent Setting Powder",
    description: "Blurs imperfections and eliminates shine without cakeyness.",
    price: 34.00,
    imageUrl: "/images/translucent_setting_powder.jpg",
    category: "Face",
    stockCount: 40,
  },
  {
    name: "Cream Contour Stick",
    description: "Easy-to-blend formula for sculpting facial features.",
    price: 26.00,
    imageUrl: "https://images.unsplash.com/photo-1625014618427-fbc980b974f5?auto=format&fit=crop&w=600&q=80",
    category: "Face",
    stockCount: 30,
  },
  {
    name: "Velvet Blur Primer",
    description: "Smooths pores and creates the perfect canvas for makeup.",
    price: 32.00,
    imageUrl: "/images/velvet_blur_primer.jpg",
    category: "Face",
    stockCount: 25,
  },
  {
    name: "Under-Eye Concealer",
    description: "Full coverage concealer that brightens and hides dark circles.",
    price: 24.00,
    imageUrl: "/images/under_eye_concealer.jpg",
    category: "Face",
    stockCount: 50,
  },
  {
    name: "Champagne Glow Highlighter",
    description: "Ultra-fine shimmer for a luminous, lit-from-within glow.",
    price: 30.00,
    imageUrl: "/images/champagne_glow_highlighter.jpg",
    category: "Face",
    stockCount: 20,
  },
  {
    name: "Matte Bronzing Powder",
    description: "Sun-kissed warmth with a natural matte finish.",
    price: 35.00,
    imageUrl: "/images/matte_bronzing_powder.jpg",
    category: "Face",
    stockCount: 15,
  },

  // --- EYES (8 Products) ---
  {
    name: "Sunset Glow Eyeshadow Palette",
    description: "Warm, vibrant colors perfect for professional looks.",
    price: 35.50,
    imageUrl: "/images/eyeshadow_demo_1776938150840.png",
    category: "Eyes",
    stockCount: 20,
  },
  {
    name: "Volumizing Mascara",
    description: "Dramatic, clump-free lashes with long-lasting formula.",
    price: 22.50,
    imageUrl: "/images/mascara_demo.png",
    category: "Eyes",
    stockCount: 60,
  },
  {
    name: "Matte Liquid Eyeliner",
    description: "Precision felt-tip for the perfect wing every time.",
    price: 18.00,
    imageUrl: "/images/matte_liquid_eyeliner.jpg",
    category: "Eyes",
    stockCount: 45,
  },
  {
    name: "Brow Sculpting Gel",
    description: "Clear gel to shape and hold eyebrows in place.",
    price: 16.00,
    imageUrl: "/images/brow_sculpting_gel.jpg",
    category: "Eyes",
    stockCount: 50,
  },
  {
    name: "Silk Shimmer Eyeshadow",
    description: "High-pigment single shadow with a metallic finish.",
    price: 12.00,
    imageUrl: "/images/silk_shimmer_eyeshadow.jpg",
    category: "Eyes",
    stockCount: 35,
  },
  {
    name: "Waterproof Eye Pencil",
    description: "Creamy eyeliner that won't smudge or fade.",
    price: 15.00,
    imageUrl: "/images/waterproof_eye_pencil.jpg",
    category: "Eyes",
    stockCount: 40,
  },
  {
    name: "Precision Brow Pencil",
    description: "Ultra-fine tip for hair-like strokes and defined brows.",
    price: 19.00,
    imageUrl: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=600&q=80",
    category: "Eyes",
    stockCount: 55,
  },
  {
    name: "Glitter Lid Topper",
    description: "Sparkling top coat to add dimension to any eye look.",
    price: 21.00,
    imageUrl: "/images/glitter_lid_topper.jpg",
    category: "Eyes",
    stockCount: 15,
  },

  // --- LIPS (8 Products) ---
  {
    name: "Classic Velvet Red Lipstick",
    description: "Vibrant red lipstick with a stunning matte finish.",
    price: 24.99,
    imageUrl: "/images/lipstick_demo_1776937901037.png",
    category: "Lips",
    stockCount: 50,
  },
  {
    name: "Plumping Lip Gloss",
    description: "High-shine, non-sticky gloss that visibly plumps.",
    price: 20.00,
    imageUrl: "/images/plumping_lip_gloss.jpg",
    category: "Lips",
    stockCount: 55,
  },
  {
    name: "Nude Matte Liquid Lipstick",
    description: "Long-wearing nude shade that stays put all day.",
    price: 22.00,
    imageUrl: "/images/nude_matte_liquid_lipstick.jpg",
    category: "Lips",
    stockCount: 40,
  },
  {
    name: "Satin Finish Lip Liner",
    description: "Defines and shapes lips with creamy precision.",
    price: 14.00,
    imageUrl: "/images/satin_finish_lip_liner.jpg",
    category: "Lips",
    stockCount: 60,
  },
  {
    name: "Hydrating Lip Balm",
    description: "Deeply nourishing formula with a hint of tint.",
    price: 12.00,
    imageUrl: "/images/hydrating_lip_balm.jpg",
    category: "Lips",
    stockCount: 80,
  },
  {
    name: "Berry Stain Gloss",
    description: "A lightweight stain that provides lasting color.",
    price: 18.00,
    imageUrl: "https://images.unsplash.com/photo-1571646034647-52e6ea84b28c?auto=format&fit=crop&w=600&q=80",
    category: "Lips",
    stockCount: 25,
  },
  {
    name: "Lip Scrub & Mask Duo",
    description: "Exfoliates and repairs for perfectly smooth lips.",
    price: 26.00,
    imageUrl: "/images/lip_scrub_mask_duo.jpg",
    category: "Lips",
    stockCount: 20,
  },
  {
    name: "Rose Quartz Lip Oil",
    description: "Ultra-hydrating oil with a high-gloss finish.",
    price: 20.00,
    imageUrl: "/images/rose_quartz_lip_oil.jpg",
    category: "Lips",
    stockCount: 30,
  },

  // --- MAKEUP TOOLS (8 Products) ---
  {
    name: "Pro Brush Set (12pc)",
    description: "Complete set of high-quality synthetic brushes.",
    price: 85.00,
    imageUrl: "/images/pro_brush_set_12pc.jpg",
    category: "Makeup Tools",
    stockCount: 15,
  },
  {
    name: "Wonder Blender Sponge",
    description: "Seamlessly blends foundation for a flawless look.",
    price: 12.00,
    imageUrl: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80",
    category: "Makeup Tools",
    stockCount: 100,
  },
  {
    name: "Precision Lash Curler",
    description: "Gives lashes a dramatic lift and curl.",
    price: 18.00,
    imageUrl: "/images/precision_lash_curler.jpg",
    category: "Makeup Tools",
    stockCount: 40,
  },
  {
    name: "Acrylic Makeup Organizer",
    description: "Keep your vanity tidy with this sleek storage.",
    price: 45.00,
    imageUrl: "/images/acrylic_makeup_organizer.jpg",
    category: "Makeup Tools",
    stockCount: 10,
  },
  {
    name: "Duo-Fiber Face Brush",
    description: "Perfect for stippling foundation and blush.",
    price: 22.00,
    imageUrl: "/images/kabuki_brush.jpg",
    category: "Makeup Tools",
    stockCount: 30,
  },
  {
    name: "Silicone Brush Cleaner",
    description: "Makes cleaning your tools quick and easy.",
    price: 10.00,
    imageUrl: "/images/silicone_brush_cleaner.jpg",
    category: "Makeup Tools",
    stockCount: 50,
  },
  {
    name: "LED Vanity Mirror",
    description: "Adjustable lighting for perfect makeup application.",
    price: 65.00,
    imageUrl: "/images/led_vanity_mirror.jpg",
    category: "Makeup Tools",
    stockCount: 8,
  },
  {
    name: "Blending Palette",
    description: "Mix your foundations and lipsticks like a pro.",
    price: 15.00,
    imageUrl: "/images/blending_palette.jpg",
    category: "Makeup Tools",
    stockCount: 20,
  },

  // --- NAILS (8 Products) ---
  {
    name: "Royal Red Enamel",
    description: "Classic red nail polish with a high-shine finish.",
    price: 15.00,
    imageUrl: "/images/royal_red_enamel.jpg",
    category: "Nails",
    stockCount: 40,
  },
  {
    name: "Soft Nude Gel Polish",
    description: "Elegant nude shade for a sophisticated look.",
    price: 18.00,
    imageUrl: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=600&q=80",
    category: "Nails",
    stockCount: 35,
  },
  {
    name: "High-Gloss Top Coat",
    description: "Seal your manicure with extreme shine and durability.",
    price: 12.00,
    imageUrl: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=600&q=80",
    category: "Nails",
    stockCount: 50,
  },
  {
    name: "Strengthening Base Coat",
    description: "Protects nails and prevents staining.",
    price: 12.00,
    imageUrl: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=600&q=80",
    category: "Nails",
    stockCount: 45,
  },
  {
    name: "Professional Nail File Set",
    description: "Everything you need to shape and buff your nails.",
    price: 8.00,
    imageUrl: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&w=600&q=80",
    category: "Nails",
    stockCount: 100,
  },
  {
    name: "Nourishing Cuticle Oil",
    description: "Hydrates and repairs dry cuticles instantly.",
    price: 14.00,
    imageUrl: "https://images.unsplash.com/photo-1616683693504-3ee7e13e9d92?auto=format&fit=crop&w=600&q=80",
    category: "Nails",
    stockCount: 30,
  },
  {
    name: "Glitter Sparkle Polish",
    description: "Dazzling glitter for a festive manicure.",
    price: 16.00,
    imageUrl: "https://images.unsplash.com/photo-1583241475879-da37a8ecd150?auto=format&fit=crop&w=600&q=80",
    category: "Nails",
    stockCount: 25,
  },
  {
    name: "Matte Finish Top Coat",
    description: "Instantly transform any polish into a matte look.",
    price: 12.00,
    imageUrl: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=600&q=80",
    category: "Nails",
    stockCount: 20,
  },

  // --- HAIR (8 Products) ---
  {
    name: "Argan Oil Repair Mask",
    description: "Deep conditioning treatment for damaged hair.",
    price: 38.00,
    imageUrl: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=600&q=80",
    category: "Hair",
    stockCount: 20,
  },
  {
    name: "Silky Smooth Shampoo",
    description: "Gently cleanses while adding shine and softness.",
    price: 24.00,
    imageUrl: "https://images.unsplash.com/photo-1535585209827-a15fefbc76a9?auto=format&fit=crop&w=600&q=80",
    category: "Hair",
    stockCount: 50,
  },
  {
    name: "Nourishing Conditioner",
    description: "Detangles and hydrates for frizz-free hair.",
    price: 24.00,
    imageUrl: "/images/nourishing_conditioner.jpg",
    category: "Hair",
    stockCount: 45,
  },
  {
    name: "Volume Boost Mousse",
    description: "Lightweight formula for incredible body and lift.",
    price: 18.00,
    imageUrl: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80",
    category: "Hair",
    stockCount: 30,
  },
  {
    name: "Heat Protectant Spray",
    description: "Safeguards hair from styling tools up to 450°F.",
    price: 22.00,
    imageUrl: "/images/heat_protectant_spray.jpg",
    category: "Hair",
    stockCount: 35,
  },
  {
    name: "Glossy Shine Serum",
    description: "Eliminates flyaways and adds a brilliant finish.",
    price: 26.00,
    imageUrl: "/images/advanced_repair_hair_oil.jpg",
    category: "Hair",
    stockCount: 25,
  },
  {
    name: "Dry Shampoo Fresh",
    description: "Revitalizes hair between washes without residue.",
    price: 20.00,
    imageUrl: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=600&q=80",
    category: "Hair",
    stockCount: 40,
  },
  {
    name: "Curl Defining Cream",
    description: "Enhances and shapes curls with flexible hold.",
    price: 28.00,
    imageUrl: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80",
    category: "Hair",
    stockCount: 15,
  }
];

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('MongoDB connected for seeding...');
    
    // Clear existing products
    await Product.deleteMany();
    console.log('Existing products cleared.');

    const categoryMap = {
      "Face": "Face Care",
      "Eyes": "Eyes Care",
      "Lips": "Lips Care",
      "Nails": "Nails Care",
      "Hair": "Hair Care",
      "Makeup Tools": "Makeup Tools"
    };

    const newArrivals = [
      {
        name: "Diamond Glow Serum",
        description: "Intensive illuminating serum for a radiant complexion.",
        price: 55.00,
        imageUrl: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80",
        category: "New Arrivals",
        stockCount: 15,
      },
      {
        name: "Midnight Recovery Night Cream",
        description: "Restores and replenishes skin while you sleep.",
        price: 48.00,
        imageUrl: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=600&q=80",
        category: "New Arrivals",
        stockCount: 20,
      },
      {
        name: "Luxe Matte Liquid Lip Kit",
        description: "A complete lip kit for the perfect pout.",
        price: 32.00,
        imageUrl: "/images/nude_matte_liquid_lipstick.jpg",
        category: "New Arrivals",
        stockCount: 40,
      },
      {
        name: "Holographic Highlighting Palette",
        description: "Four ethereal shades for a multi-dimensional glow.",
        price: 42.00,
        imageUrl: "/images/champagne_glow_highlighter.jpg",
        category: "New Arrivals",
        stockCount: 25,
      },
      {
        name: "Pro-Collagen Cleansing Balm",
        description: "Melt away makeup with this luxurious cleansing balm.",
        price: 36.00,
        imageUrl: "/images/hydrating_lip_balm.jpg",
        category: "New Arrivals",
        stockCount: 50,
      }
    ];

    const allProducts = [...products, ...newArrivals];

    const skinTypesList = ['Oily', 'Dry', 'Combination', 'Sensitive', 'Normal'];
    
    // Helper to get random number
    const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
    
    const dummyNames = ["Sarah M.", "Jessica T.", "Emily R.", "Amanda B.", "David C.", "Michael S.", "Laura K.", "Samantha L."];
    const dummyComments = [
      "This product is absolutely amazing! It works exactly as described and the quality is top-notch. Highly recommend!",
      "I love this so much! I use it every day and the results are incredible.",
      "Really good value for the price. I was surprised by how well it worked.",
      "A must-have for anyone's routine. Seriously, don't hesitate to buy this.",
      "It's okay, not the best I've tried but it gets the job done.",
      "Fantastic! Will definitely be repurchasing when I run out.",
      "Exceeded my expectations! The formula is so smooth and long-lasting.",
      "I've seen a noticeable difference since I started using this. Great product!"
    ];

    const productsWithSkinTypes = allProducts.map((p, i) => {
      const types = [];
      types.push(skinTypesList[i % 5]);
      types.push(skinTypesList[(i + 2) % 5]);
      if (i % 3 === 0) types.push(skinTypesList[(i + 4) % 5]);
      
      // Generate 1-3 random reviews
      const numReviewsToGenerate = getRandomInt(1, 3);
      const reviews = [];
      let totalRating = 0;
      
      for(let j=0; j<numReviewsToGenerate; j++) {
        const rating = getRandomInt(4, 5); // mostly 4-5 stars for dummy data
        const review = {
          name: dummyNames[getRandomInt(0, dummyNames.length - 1)],
          rating,
          comment: dummyComments[getRandomInt(0, dummyComments.length - 1)],
        };
        reviews.push(review);
        totalRating += rating;
      }
      
      const numReviews = reviews.length;
      const averageRating = totalRating / numReviews;

      return { 
        ...p, 
        skinTypes: types,
        category: categoryMap[p.category] || p.category,
        reviews,
        rating: averageRating,
        numReviews
      };
    });

    // Insert demo products
    await Product.insertMany(productsWithSkinTypes);
    console.log('Demo products inserted successfully!');

    process.exit();
  })
  .catch((error) => {
    console.error('Error with database seeding:', error);
    process.exit(1);
  });
