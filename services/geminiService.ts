
export const generateSensualDescription = async (productName: string): Promise<string> => {
  // Pre-defined luxurious descriptions to replace API calls and avoid quota errors
  const descriptions = [
    "A masterpiece of elegance, designed to highlight your natural beauty with luxurious comfort.",
    "Indulge in the soft touch of luxury with this exquisitely crafted piece.",
    "Seductive, sophisticated, and undeniably you. Experience the perfect fit.",
    "Elevate your evening with this breathtaking design featuring delicate details.",
    "Pure confidence in every stitch. A timeless addition to your collection.",
    "Wrap yourself in pure elegance. Designed for those who appreciate the finer things.",
    "Intricate lace meets silky smooth fabric for a night of unforgettable romance.",
    "Captivating design with a flattering silhouette, perfect for special occasions.",
    "Experience ultimate comfort and seduction with this premium fabric blend.",
    "A touch of glamour for your intimate wardrobe, featuring exquisite craftsmanship."
  ];
  
  // Use the product name to deterministically select a description
  // This ensures the same product always gets the same description and satisfies TS usage checks
  const index = productName.length + productName.charCodeAt(0);
  
  return descriptions[index % descriptions.length];
};

export const suggestLingerieStyles = async (searchTerm: string): Promise<string[]> => {
  const term = searchTerm.toLowerCase();
  
  // Static logic to mimic "AI" suggestions without API calls
  if (term.includes('red')) return ["Red Lace Teddy", "Crimson Robe", "Burgundy Set"];
  if (term.includes('black')) return ["Black Corset", "Noir Slip", "Dark Lace Bodysuit"];
  if (term.includes('bride') || term.includes('white')) return ["Bridal Lace Set", "White Satin Robe", "Pearl Thong"];
  if (term.includes('plus')) return ["Curvy Lace Teddy", "Plus Size Babydoll", "Supportive Bustier"];
  if (term.includes('silk') || term.includes('satin')) return ["Silk Kimono", "Satin Chemise", "Luxury Pajamas"];
  if (term.includes('corset') || term.includes('shape')) return ["Waist Cincher", "Lace Bustier", "Sculpting Bodysuit"];
  
  return ["Silk Robes", "Lace Teddies", "Satin Pajamas", "Sheer Bodysuits"];
};