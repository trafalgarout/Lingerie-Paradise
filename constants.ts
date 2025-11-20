
import { Category } from './types';

export const AMAZON_TAG = 'saidbagari-20';

export const CATEGORIES: Category[] = [
  {
    id: 'sexy-trending',
    name: 'Sexy & Trending Styles',
    searchTerm: 'sexy lingerie teddy bodysuit mesh',
    subtitles: ['Plus Size Plunging Neckline Teddy', 'Lace Bodysuit Lingerie', 'Sheer Mesh Lingerie Set', 'Open Back Lace Babydoll']
  },
  {
    id: 'romantic-elegant',
    name: 'Romantic & Elegant',
    searchTerm: 'elegant lace nightgown silk robe',
    subtitles: ['Floral Lace Chemise Nightgown', 'Satin Robe with Lace Trim', 'Lace Bralette and Panty Set']
  },
  {
    id: 'curvy-plus',
    name: 'Curvy & Plus-Size Favorites',
    searchTerm: 'plus size lingerie set corset',
    subtitles: ['Plus Size Lingerie Sets', 'Plus Size Lace Babydolls', 'Plus Size Corset Bustiers']
  },
  {
    id: 'nightwear-luxury',
    name: 'Nightwear & Lounge Luxury',
    searchTerm: 'satin pajama set silk sleepwear',
    subtitles: ['Satin Pajama Sets', 'Silk Cami & Shorts', 'Luxury Satin Sleepwear']
  },
  {
    id: 'seductive-occasion',
    name: 'Seductive & Special Occasion',
    searchTerm: 'bridal lingerie red lace teddy',
    subtitles: ['Bridal White Lace Lingerie', 'Valentine’s Day Lingerie', 'Red Lace Teddy', 'Black Strappy Lingerie Sets']
  },
  {
    id: 'shapewear',
    name: 'Shapewear & Corsets',
    searchTerm: 'corset top bustier waist trainer',
    subtitles: ['Lace Corset Tops', 'Bustier Corsets', 'Tummy Control Bodysuits']
  },
  {
    id: 'premium',
    name: 'Premium Designer Styles',
    searchTerm: 'luxury silk lingerie designer bodysuit',
    subtitles: ['Luxury Silk Lingerie', 'High-End Lace Bodysuits', 'Premium Satin']
  }
];

export const LEGAL_CONTENT: Record<string, string> = {
  'Privacy Policy': `
    <p class="mb-4">At Lingerie Paradise, we are committed to protecting your privacy and ensuring a secure experience. This Privacy Policy explains how we handle information when you visit our website.</p>
    
    <h3 class="text-rose-gold font-serif text-lg mt-6 mb-2">1. Information We Collect</h3>
    <p class="mb-4">We do not directly collect personal identification information (such as names, addresses, or payment details) on this website. As an affiliate showcase, all transactions occur on Amazon.com.</p>
    
    <h3 class="text-rose-gold font-serif text-lg mt-6 mb-2">2. Cookies & Tracking</h3>
    <p class="mb-4">We use cookies to analyze traffic and for affiliate tracking purposes. When you click on a product link, a cookie may be placed on your device to attribute the referral to us, ensuring we receive a commission for the sale at no extra cost to you.</p>
    
    <h3 class="text-rose-gold font-serif text-lg mt-6 mb-2">3. Third-Party Links</h3>
    <p class="mb-4">Our website contains links to third-party websites, specifically Amazon. If you follow a link to any of these websites, please note that they have their own privacy policies and that we do not accept any responsibility or liability for these policies.</p>
  `,
  'Terms of Service': `
    <p class="mb-4">Welcome to Lingerie Paradise. By accessing this website, you agree to the following terms and conditions.</p>

    <h3 class="text-rose-gold font-serif text-lg mt-6 mb-2">1. Use of Website</h3>
    <p class="mb-4">You must be at least 18 years of age to use this website. The content provided is for general information and shopping purposes only.</p>

    <h3 class="text-rose-gold font-serif text-lg mt-6 mb-2">2. Affiliate Relationship</h3>
    <p class="mb-4">Lingerie Paradise acts as a curator of products available on Amazon. We do not sell, manufacture, or ship any products directly. Any issues with products purchased must be directed to Amazon or the respective seller.</p>

    <h3 class="text-rose-gold font-serif text-lg mt-6 mb-2">3. Intellectual Property</h3>
    <p class="mb-4">The unique design, branding, and curation of Lingerie Paradise are owned by us. Product images and trademarks belong to their respective owners on Amazon.</p>
  `,
  'Cookie Policy': `
    <p class="mb-4">This Cookie Policy explains how Lingerie Paradise uses cookies and similar technologies to recognize you when you visit our website.</p>

    <h3 class="text-rose-gold font-serif text-lg mt-6 mb-2">What are cookies?</h3>
    <p class="mb-4">Cookies are small data files that are placed on your computer or mobile device when you visit a website. They are widely used by website owners in order to make their websites work, or to work more efficiently, as well as to provide reporting information.</p>

    <h3 class="text-rose-gold font-serif text-lg mt-6 mb-2">How we use cookies</h3>
    <ul class="list-disc pl-5 space-y-2 mb-4 text-gray-300">
      <li><strong>Essential Cookies:</strong> Necessary for the website to function properly.</li>
      <li><strong>Affiliate Cookies:</strong> Used to track referrals to Amazon. These expire typically after 24 hours.</li>
      <li><strong>Analytics Cookies:</strong> Help us understand how visitors interact with the site.</li>
    </ul>
  `,
  'Affiliate Disclosure': `
    <p class="mb-4 font-medium text-white">Lingerie Paradise is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com.</p>

    <h3 class="text-rose-gold font-serif text-lg mt-6 mb-2">How it works</h3>
    <p class="mb-4">When you click on links to various merchants on this site and make a purchase, this can result in this site earning a commission. Affiliate programs and affiliations include, but are not limited to, the eBay Partner Network and Amazon Associates.</p>

    <h3 class="text-rose-gold font-serif text-lg mt-6 mb-2">No Extra Cost to You</h3>
    <p class="mb-4">The price of the product is the same for you whether it is an affiliate link or not. Our commission comes from the retailer's margin, not your pocket.</p>
  `,
  'Contact Us': `
    <p class="mb-4">We are here to assist you on your journey to elegance.</p>
    <h3 class="text-rose-gold font-serif text-lg mt-6 mb-2">General Inquiries</h3>
    <p class="mb-4">For questions about our curation or website, please email us at <a href="mailto:support@lingerieparadise.store" class="text-rose-400 hover:underline">support@lingerieparadise.store</a>.</p>
    <h3 class="text-rose-gold font-serif text-lg mt-6 mb-2">Order Support</h3>
    <p class="mb-4">As all purchases are securely processed by Amazon, please contact Amazon Customer Service for issues regarding shipping, tracking, or returns of specific items.</p>
  `,
  'Shipping Info': `
    <p class="mb-4">Experience seamless delivery through our partnership with Amazon.</p>
    <h3 class="text-rose-gold font-serif text-lg mt-6 mb-2">Delivery Times</h3>
    <p class="mb-4">Most items are eligible for Amazon Prime fast shipping. Standard delivery times range from 2-5 business days depending on your location.</p>
    <h3 class="text-rose-gold font-serif text-lg mt-6 mb-2">Tracking</h3>
    <p class="mb-4">Once your order is dispatched, you will receive a tracking number directly from Amazon to monitor your package's arrival.</p>
  `,
  'Returns': `
    <p class="mb-4">Your satisfaction is our priority. If a piece isn't perfect, returning it is simple.</p>
    <h3 class="text-rose-gold font-serif text-lg mt-6 mb-2">Policy</h3>
    <p class="mb-4">Returns are processed via Amazon's Returns Center. Most items can be returned within 30 days of receipt if they are in new, unworn condition with tags attached.</p>
    <h3 class="text-rose-gold font-serif text-lg mt-6 mb-2">How to Return</h3>
    <p class="mb-4">Visit your Amazon "Orders" page, select the item, and choose "Return or Replace Items" to generate your return label.</p>
  `,
  'Size Guide': `
    <p class="mb-4">Embrace your curves with the perfect fit. Sizing may vary by brand, but here is a general guide.</p>
    <div class="overflow-x-auto">
      <table class="w-full text-left text-sm text-gray-300 border-collapse">
        <thead class="text-rose-gold font-serif uppercase">
          <tr>
            <th class="py-2 border-b border-white/10">Size</th>
            <th class="py-2 border-b border-white/10">US Size</th>
            <th class="py-2 border-b border-white/10">Bust (in)</th>
            <th class="py-2 border-b border-white/10">Waist (in)</th>
            <th class="py-2 border-b border-white/10">Hips (in)</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-white/10">
          <tr><td class="py-2">XS</td><td class="py-2">0-2</td><td class="py-2">31-32</td><td class="py-2">23-24</td><td class="py-2">33-34</td></tr>
          <tr><td class="py-2">S</td><td class="py-2">4-6</td><td class="py-2">33-34</td><td class="py-2">25-26</td><td class="py-2">35-36</td></tr>
          <tr><td class="py-2">M</td><td class="py-2">8-10</td><td class="py-2">35-36</td><td class="py-2">27-28</td><td class="py-2">37-38</td></tr>
          <tr><td class="py-2">L</td><td class="py-2">12-14</td><td class="py-2">38-39</td><td class="py-2">30-31</td><td class="py-2">40-41</td></tr>
          <tr><td class="py-2">XL</td><td class="py-2">16-18</td><td class="py-2">40-42</td><td class="py-2">32-34</td><td class="py-2">42-44</td></tr>
        </tbody>
      </table>
    </div>
    <p class="mt-4 text-xs text-gray-400 italic">*We strongly recommend checking the specific size chart on the individual Amazon product page for the most accurate measurements.</p>
  `
};

export const NAV_CONTENT: Record<string, string> = {
  'Collections': `
    <p class="mb-4 text-lg">Explore our curated worlds of seduction and comfort.</p>
    <div class="grid gap-6 md:grid-cols-2">
      <div class="p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
        <h4 class="text-rose-gold font-serif text-xl mb-2">Sexy & Trending</h4>
        <p class="text-sm text-gray-400">For the bold. Featuring daring cuts, sheer mesh, and plunging necklines that demand attention.</p>
      </div>
      <div class="p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
        <h4 class="text-rose-gold font-serif text-xl mb-2">Romantic & Elegant</h4>
        <p class="text-sm text-gray-400">Timeless beauty. Soft lace, floral embroidery, and flowing satin robes for intimate evenings.</p>
      </div>
      <div class="p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
        <h4 class="text-rose-gold font-serif text-xl mb-2">Curvy & Plus-Size</h4>
        <p class="text-sm text-gray-400">Celebrating every body. Supportive, flattering, and incredibly sexy styles for curves.</p>
      </div>
      <div class="p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
        <h4 class="text-rose-gold font-serif text-xl mb-2">Nightwear Luxury</h4>
        <p class="text-sm text-gray-400">Unwind in style. Premium silk pajamas and cami sets designed for the ultimate beauty sleep.</p>
      </div>
      <div class="p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
        <h4 class="text-rose-gold font-serif text-xl mb-2">Seductive Occasion</h4>
        <p class="text-sm text-gray-400">For unforgettable nights. Bridal white, valentine red, and strappy statement pieces.</p>
      </div>
      <div class="p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
        <h4 class="text-rose-gold font-serif text-xl mb-2">Premium Designer</h4>
        <p class="text-sm text-gray-400">The height of luxury. Exquisite materials and high-end craftsmanship.</p>
      </div>
    </div>
  `,
  'Best Sellers': `
    <p class="mb-6 text-lg">Our most coveted pieces, loved by thousands.</p>
    <div class="space-y-6">
      <div class="flex items-start gap-4 p-4 bg-white/5 rounded-lg border border-white/5">
        <span class="text-4xl font-display text-rose-500/50">01</span>
        <div>
          <h4 class="text-white font-bold">The Plunging Teddy</h4>
          <p class="text-sm text-gray-400 mb-2">A versatile classic that flatters every shape. Rated 4.8/5 stars by our community.</p>
          <span class="text-xs text-rose-300 uppercase tracking-wide">Trending Now</span>
        </div>
      </div>
      <div class="flex items-start gap-4 p-4 bg-white/5 rounded-lg border border-white/5">
        <span class="text-4xl font-display text-rose-500/50">02</span>
        <div>
          <h4 class="text-white font-bold">Satin Robe & Chemise Set</h4>
          <p class="text-sm text-gray-400 mb-2">The ultimate gift for yourself or a loved one. Pure elegance and comfort combined.</p>
           <span class="text-xs text-rose-300 uppercase tracking-wide">Most Gifted</span>
        </div>
      </div>
      <div class="flex items-start gap-4 p-4 bg-white/5 rounded-lg border border-white/5">
        <span class="text-4xl font-display text-rose-500/50">03</span>
        <div>
          <h4 class="text-white font-bold">Lace Bustier Corset</h4>
          <p class="text-sm text-gray-400 mb-2">Structured support meets delicate design. A wardrobe essential for special occasions.</p>
           <span class="text-xs text-rose-300 uppercase tracking-wide">Editor's Pick</span>
        </div>
      </div>
    </div>
    <p class="mt-8 text-center text-rose-300 text-sm italic">Explore the categories on our homepage to shop these styles.</p>
  `,
  'New Arrivals': `
    <div class="relative overflow-hidden rounded-xl bg-gradient-to-r from-rose-900/40 to-violet-900/40 p-8 text-center mb-8 border border-white/10">
      <h3 class="text-2xl font-display text-white mb-2">New Season Collection</h3>
      <p class="text-rose-200 font-serif italic">Fresh florals and pastel hues have just landed.</p>
    </div>
    <p class="mb-6 text-gray-300">We update our catalog weekly to bring you the latest trends from the world of luxury lingerie.</p>
    <h4 class="text-rose-gold font-serif text-lg mb-4">Just In:</h4>
    <ul class="space-y-4 text-gray-300">
      <li class="flex items-center gap-3 bg-white/5 p-3 rounded-lg">
        <span class="w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_10px_#f43f5e]"></span> 
        <span>Velvet Bodysuits <span class="text-gray-500 text-xs ml-2">- Midnight Blue Edition</span></span>
      </li>
      <li class="flex items-center gap-3 bg-white/5 p-3 rounded-lg">
        <span class="w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_10px_#f43f5e]"></span> 
        <span>Emerald Green Lace Sets <span class="text-gray-500 text-xs ml-2">- Limited Stock</span></span>
      </li>
      <li class="flex items-center gap-3 bg-white/5 p-3 rounded-lg">
        <span class="w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_10px_#f43f5e]"></span> 
        <span>Sheer Pearl-Embellished Robes <span class="text-gray-500 text-xs ml-2">- Bridal Exclusive</span></span>
      </li>
      <li class="flex items-center gap-3 bg-white/5 p-3 rounded-lg">
        <span class="w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_10px_#f43f5e]"></span> 
        <span>High-Waisted Strappy Sets <span class="text-gray-500 text-xs ml-2">- Festival Ready</span></span>
      </li>
    </ul>
  `,
  'About': `
    <div class="text-center mb-8">
      <span class="font-display text-3xl text-white font-bold">Lingerie<span class="text-rose-gold">Paradise</span></span>
      <div class="h-1 w-20 bg-rose-500 mx-auto mt-4 rounded-full"></div>
    </div>
    <p class="mb-6 text-lg leading-relaxed text-gray-200 text-center font-light">
      "Lingerie is not just about what you wear underneath. It’s about how it makes you feel."
    </p>
    <p class="mb-6 text-gray-400 leading-relaxed">
      Lingerie Paradise was born from a desire to make luxury accessible. We believe that lingerie is a foundation of confidence and self-expression. Our mission is to curate the most seductive, elegant, and high-quality pieces from Amazon's vast marketplace, presenting them in a boutique experience.
    </p>
    <h3 class="text-rose-gold font-serif text-xl mt-8 mb-4">Our Promise</h3>
    <div class="grid grid-cols-2 gap-4 text-sm text-gray-300">
      <div class="bg-white/5 p-4 rounded-lg text-center border border-white/5 hover:border-rose-500/30 transition-colors">
        <strong class="block text-white mb-1">Curated Selection</strong>
        Only 4+ star rated items
      </div>
      <div class="bg-white/5 p-4 rounded-lg text-center border border-white/5 hover:border-rose-500/30 transition-colors">
        <strong class="block text-white mb-1">Trusted Reviews</strong>
        Verified purchases only
      </div>
      <div class="bg-white/5 p-4 rounded-lg text-center border border-white/5 hover:border-rose-500/30 transition-colors">
        <strong class="block text-white mb-1">Fast Shipping</strong>
        Prime eligible picks
      </div>
      <div class="bg-white/5 p-4 rounded-lg text-center border border-white/5 hover:border-rose-500/30 transition-colors">
        <strong class="block text-white mb-1">Privacy First</strong>
        Discrete packaging
      </div>
    </div>
  `
};
