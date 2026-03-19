const imageNumbers = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
  11, 12, 13, 14, 15, 16, 17, 18, 19,
  21, 22, 23, 24, 25, 26, 27, 28, 29,
  31, 32, 33, 34, 35, 36, 37, 38, 39, 40
];

const categories = ['outerwear', 'tops', 'bottoms'];
const outerwearNouns = ['Trench', 'Blazer', 'Overcoat', 'Jacket', 'Windbreaker', 'Parka'];
const topNouns = ['Tee', 'Sweater', 'Blouse', 'Shirt', 'Knitwear', 'Turtleneck'];
const bottomNouns = ['Trousers', 'Chinos', 'Denim', 'Shorts', 'Pants', 'Skirts'];

const adjectives = ['Minimalist', 'Essential', 'Structured', 'Tailored', 'Oversized', 'Classic', 'Relaxed', 'Silk Blend', 'Modern', 'Refined'];

export const products = imageNumbers.map((num, i) => {
  const padNum = num.toString().padStart(3, '0');
  const cat = categories[i % categories.length];
  
  let nounList;
  if (cat === 'outerwear') nounList = outerwearNouns;
  else if (cat === 'tops') nounList = topNouns;
  else nounList = bottomNouns;

  const adj = adjectives[i % adjectives.length];
  const noun = nounList[(i * 3) % nounList.length];
  const price = 1500 + ((i * 750) % 8000);
  
  let badge = '';
  if (i % 7 === 0) badge = 'New';
  else if (i % 11 === 0) badge = 'Bestseller';
  else if (i % 15 === 0) badge = 'Limited';

  return {
    id: i + 1,
    name: `${adj} ${noun}`,
    category: cat,
    price: price,
    image: `/clothes_img/${padNum}.jpg`,
    badge: badge
  };
});

export const blogPosts = [
  { id: 1, title: "The Art of Less", excerpt: "Why minimalist fashion is dominating the modern wardrobe.", date: "Oct 12, 2026", image: "/clothes_img/001.jpg" },
  { id: 2, title: "Sustainable Fabrics Guide", excerpt: "Understanding the materials that make up your everyday essentials.", date: "Sep 28, 2026", image: "/clothes_img/005.jpg" },
  { id: 3, title: "Transitioning Seasons", excerpt: "How to perfectly layer your outfits for unpredictable weather.", date: "Sep 15, 2026", image: "/clothes_img/036.jpg" },
  { id: 4, title: "The Perfect Fit", excerpt: "Tailoring techniques that distinguish premium garments.", date: "Sep 02, 2026", image: "/clothes_img/011.jpg" }
];
