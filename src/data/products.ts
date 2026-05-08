export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  gallery?: string[];
  tags?: string[];
  isNew?: boolean;
}

export const products: Product[] = [
  {
    id: "W-201",
    name: "The Sapphire Artisan Show Shirt",
    category: "Show Couture",
    image: "https://lh3.googleusercontent.com/d/1_h7D8r3xRW1J4eNTrx-ysiDLbHWb0zob",
    tags: ["Bespoke", "Crystal", "Show Shirt", "Western Luxury", "Handcrafted"]
  },
  {
    id: "W-202",
    name: "The Black Diamond Show Shirt",
    category: "Show Couture",
    image: "https://lh3.googleusercontent.com/d/13xd3lheAbPdc4j-zNHzt6acZEZWehz-v",
    gallery: [
      "https://lh3.googleusercontent.com/d/1eYs_RdNDut-o7rCOgDfAceIuIeTO6dQU"
    ],
    tags: ["Elite", "Onyx", "Performance Fabric", "Rodeo Fashion"]
  },
  {
    id: "W-203",
    name: "Artisan Midnight Show Shirt",
    category: "Show Couture",
    image: "https://lh3.googleusercontent.com/d/1dilguYwE06Y3XDX1v4hcdhpwP8HjnFqa",
    tags: ["Tailored", "Show Ready", "Artisan Stitched"]
  },
  {
    id: "W-204",
    name: "Elite Performance Show Shirt",
    category: "Show Couture",
    image: "https://lh3.googleusercontent.com/d/1STldzDnGoU3E_-DbQUNoWTOF4xkJOHUh",
    tags: ["Elite", "Breathable", "Show Ready"]
  },
  {
    id: "B-001",
    name: "Midnight Rodeo Artisan Boots",
    category: "Footwear",
    image: "/assets/boots.png",
    tags: ["Genuine Leather", "Cowboy Boots", "Artisan Footwear", "Luxury Rodeo"]
  },
  {
    id: "S-001",
    name: "Silver Engraved Heritage Spur",
    category: "Hardware",
    image: "https://lh3.googleusercontent.com/d/1ULW5ijZvMk98aT52OrhJi8iCmxmXWnNZ",
    tags: ["Engraved Silver", "Western Hardware", "Show Gear"]
  },
  {
    id: "E-001",
    name: "Turquoise Inlay Artisan Bridle",
    category: "Equestrian",
    image: "https://lh3.googleusercontent.com/d/1cMerKdTHznoAsikSrAJurfMzD8WZQ0YO",
    isNew: true,
    tags: ["Equestrian Luxury", "Hand-tooled", "Turquoise Inlay"]
  },
  {
    id: "E-002",
    name: "Heritage Hand-Tooled Western Saddle",
    category: "Equestrian",
    image: "https://lh3.googleusercontent.com/d/1um_vMGAFWYHOMzcltxlhiWyPtLjGQI6-",
    tags: ["Full Grain Leather", "Silver Inlay", "Master Craftsmanship"]
  },
  {
    id: "E-003",
    name: "Silver Engraved Professional Stirrups",
    category: "Equestrian",
    image: "https://lh3.googleusercontent.com/d/1KPAaBOfEeZ72uUDGW43K_B_TwnKVH_ww",
    tags: ["Sterling Silver", "Engraved", "Western Hardware"]
  },
  {
    id: "E-004",
    name: "Artisan Braided Leather Reins",
    category: "Equestrian",
    image: "/assets/lead1.jpg",
    tags: ["Braided Leather", "Soft Grip", "Show Quality"]
  },
  {
    id: "E-005",
    name: "Luxury Merino Wool Saddle Pad",
    category: "Equestrian",
    image: "https://lh3.googleusercontent.com/d/1xqoXNIy4no1V5l7rD7NjWE_8QfVCw6UC",
    tags: ["Merino Wool", "Breathable", "Artisan Woven"]
  },
  {
    id: "A-001",
    name: "Artisan Leather Cuffs",
    category: "Accessories",
    image: "https://lh3.googleusercontent.com/d/11FxRkBqZjdW6oXqYAMBo7FDxaDEvZBJP",
    tags: ["Hand-tooled Leather", "Western Accessory"]
  },
  {
    id: "A-002",
    name: "Silver Buckle Belt",
    category: "Accessories",
    image: "https://lh3.googleusercontent.com/d/1STldzDnGoU3E_-DbQUNoWTOF4xkJOHUh",
    tags: ["Sterling Silver", "Engraved Buckle", "Luxury Leather"]
  },
  {
    id: "A-003",
    name: "Western Artisan Silk Scarf",
    category: "Accessories",
    image: "/assets/lead1.jpg",
    tags: ["Luxury Silk", "Western Accessory", "Hand-printed"]
  },
];

export const categories = ["All Collections", "Show Couture", "Horse Halters Ropes", "Horse Bridle Ropes", "Accessories", "Equestrian", "Western Belts"];