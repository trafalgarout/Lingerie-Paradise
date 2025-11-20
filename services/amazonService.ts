import { Product, Category } from '../types';
import { AMAZON_TAG } from '../constants';

// Note: In a production environment with a backend, we would use the Amazon Product Advertising API.
// Since this is a frontend-only demo, we simulate the "Best Sellers" retrieval.

const IMAGES = [
  "https://images.unsplash.com/photo-1596472537366-615d7dc36d05?auto=format&fit=crop&w=500&q=80", // lace
  "https://images.unsplash.com/photo-1583846783214-7229a91b20ed?auto=format&fit=crop&w=500&q=80", // silk
  "https://images.unsplash.com/photo-1616486029423-aaa478965c96?auto=format&fit=crop&w=500&q=80", // dark
  "https://images.unsplash.com/photo-1605763240004-7e93b172d754?auto=format&fit=crop&w=500&q=80", // red
  "https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=500&q=80", // bodysuit
  "https://images.unsplash.com/photo-1509319117193-51043f65475c?auto=format&fit=crop&w=500&q=80", // purple
  "https://images.unsplash.com/photo-1620799140408-ed46b6109992?auto=format&fit=crop&w=500&q=80", // white
  "https://images.unsplash.com/photo-1518444065439-e933c0633017?auto=format&fit=crop&w=500&q=80", // dark mood
];

// Custom mapping for specific items requested
// Values can be a single string or an array of strings to cycle through
const CUSTOM_IMAGES: Record<string, string | string[]> = {
  "Plus Size Plunging Neckline Teddy": [
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763640892/815DCoBJdVL._AC_SX569__lekyu6.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763641828/61Mur6_LnFL._AC_SY741__r1rozf.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763641827/61VL4zD05oL._AC_SY741__elsnr7.jpg"
  ],
  "Lace Bodysuit Lingerie": [
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763641082/71YO7ARUYLL._AC_SY741__ne2tcv.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763641828/71PkuQ9kAgL._AC_SX679__e603sz.jpg"
  ],
  "Sheer Mesh Lingerie Set": [
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763641240/7138CcbYPYL._AC_SY741__soprzf.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763641828/815etoHDXLL._AC_SY741__ghqdae.jpg"
  ],
  "Open Back Lace Babydoll": [
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763641513/81RlVHfmmiL._AC_SX569__gwcctf.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763641827/614vXRnLTjL._AC_SY741__c7jkxm.jpg"
  ],
  "Floral Lace Chemise Nightgown": [
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763642309/81kdI0LMEHL._AC_SX569__ocgmdd.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763642308/71rTLx4maXL._AC_SY741__zloe3s.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763642055/71vwOG-M8tL._AC_SY741__bcpgdg.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763642050/8105_5dpkmL._AC_SX569__g4qrdq.jpg"
  ],
  "Satin Robe with Lace Trim": [
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763642308/81gAlcxR2hL._AC_SY741__otqxwq.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763642296/71SVtHb2ezL._AC_SX569__pbdsao.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763642052/710hxzleaGL._AC_SX569__x63wfi.jpg"
  ],
  "Lace Bralette and Panty Set": [
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763642308/81ZmVK-tRRL._AC_SX569__hgqiyb.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763642118/71ixITSlwEL._AC_SY741__uqad7e.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763642051/71Gi2kz4MQL._AC_SY741__vwxzmm.jpg"
  ],
  "Plus Size Lingerie Sets": [
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763642997/81y1HKH5PdL._AC_SX569__rmossu.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763642992/71jWQut1-PL._AC_SY741__arwzpz.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763642987/71Ca07wtpaL._AC_SY741__paxlnn.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763642986/71geMyVEZ3L._AC_SY741__ktatii.jpg"
  ],
  "Plus Size Lace Babydolls": [
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763642996/8141342Bv0L._AC_SY741__durqpn.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763642992/71CCz4wH67L._AC_SX569__zjurfa.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763642987/716XrSLEYdL._AC_SY741__klaavo.jpg"
  ],
  "Plus Size Corset Bustiers": [
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763642994/71rMm2PlS8L._AC_SY741__wqstkz.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763642987/81P86nuBhoL._AC_SY741__lqfrdu.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763642986/71mbGM2o4vL._AC_SY741__ywg85a.jpg"
  ],
  "Satin Pajama Sets": [
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763643566/71Ki-f_DudL._AC_UL320__ch7nne.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763643562/81DlzFdXnrL._AC_UL320__v8mtgk.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763643557/71AJ847_C-L._AC_UL320__uwppdp.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763643551/61_TLFwpj7L._AC_UL320__yrjq4u.jpg"
  ],
  "Silk Cami & Shorts": [
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763643565/71bl3GZWo0L._AC_UL320__dnobot.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763643560/71UrGKanaVL._AC_UL320__w0wums.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763643556/61zGlFCjjkL._AC_UL320__szg36k.jpg"
  ],
  "Luxury Satin Sleepwear": [
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763643564/71FkMXOCSsL._AC_UL320__qd1uqe.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763643558/71N6ecijMoL._AC_UL320__gh1t4n.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763643553/615jRacM9mL._AC_UL320__ijcb9z.jpg"
  ],
  "Bridal White Lace Lingerie": [
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763644413/613x9iN1_5L._AC_SY741__ew4vve.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763644410/61eYdt3otDL._AC_SY741__uxbscq.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763644409/71p1d55_guL._AC_SX569__evlvxb.jpg"
  ],
  "Valentine’s Day Lingerie": [
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763644405/71kkzauo_0L._AC_SX569__exnjhc.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763644405/61OREjN4a2L._AC_SY741__ah1w8i.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763644404/71B1wfhg5zL._AC_SY741__plhbww.jpg"
  ],
  "Red Lace Teddy": [
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763644399/61oBT3qxGUL._AC_SY741__sdkjoj.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763644399/71Rq7K0xkKL._AC_SX569__pbmukh.jpg"
  ],
  "Black Strappy Lingerie Sets": [
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763644398/81-CWYY6FZL._AC_SY741__vlq2de.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763644398/8181ywvWmVL._AC_SX569__agg6zm.jpg"
  ],
  "Lace Corset Tops": [
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763644813/7153xBOPvwL._AC_UL320__hgs39j.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763644814/61cs4JgwwTL._AC_UL320__wskrsd.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763644811/81t-cwGObDL._AC_UL320__gm7mde.jpg"
  ],
  "Bustier Corsets": [
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763644810/617LOyyFOiL._AC_UL320__mggjgf.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763644795/71yvZBpx9qL._AC_SX569__igeeum.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763644794/71pJVg8Pb2L._AC_SY741__nxsdyg.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763644724/81y1HKH5PdL._AC_SX569__n1hf2o.jpg"
  ],
  "Tummy Control Bodysuits": [
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763644722/71xKjG79QUL._AC_SY741__hmuemm.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763644722/8141342Bv0L._AC_SY741__awhanq.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763644722/61OKaxei1dL._AC_SY741__sxnxeh.jpg"
  ],
  "Luxury Silk Lingerie": [
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763645234/71omEInbnwL._AC_UL320__z892xv.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763645237/71nGIThCCIS._AC_UL320__lghdas.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763645235/71P0R6RsSKL._AC_UL320__wgirwt.jpg"
  ],
  "High-End Lace Bodysuits": [
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763645233/61g2glUzQpL._AC_UL320__mi2i0a.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763645231/71K0btI6abL._AC_UL320__q6gx8q.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763645230/81902mburhL._AC_UL320__oj5wcj.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763645227/71fPVNyp4FL._AC_UL320__zhyrsp.jpg"
  ],
  "Premium Satin": [
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763645226/71KuQltf1DL._AC_UL320__mfvuux.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763645223/81M61PzqRSL._AC_UL320__zx0qbz.jpg",
    "https://res.cloudinary.com/dqckzvdmf/image/upload/v1763645222/61lImoPjHSL._AC_UL320__fftgm3.jpg"
  ]
};

const FIXED_PRODUCTS: Record<string, { title: string; link: string }[]> = {
  'sexy-trending': [
    { title: "Romantic Plus Size Plunging Neckline Teddy", link: "https://amzn.to/3LQrd91" },
    { title: "Elegant Lace Bodysuit Lingerie", link: "https://amzn.to/4pf5VQK" },
    { title: "Premium Sheer Mesh Lingerie Set", link: "https://amzn.to/4oQOGFy" },
    { title: "Lace Open Back Lace Babydoll", link: "https://amzn.to/4r1C9ka" },
    { title: "Seductive Plus Size Plunging Neckline Teddy", link: "https://amzn.to/4iaNcDH" },
    { title: "Elegant Lace Bodysuit Lingerie", link: "https://amzn.to/4o70rXo" },
    { title: "Romantic Sheer Mesh Lingerie Set", link: "https://amzn.to/3JVTuuj" },
    { title: "Silk Open Back Lace Babydoll", link: "https://amzn.to/4plJIRd" },
    { title: "Sheer Plus Size Plunging Neckline Teddy", link: "https://amzn.to/3LOaB1E" },
    { title: "Elegant Lace Bodysuit Lingerie", link: "https://amzn.to/4ohSpew" }
  ],
  'romantic-elegant': [
    { title: "Silk Floral Lace Chemise Nightgown", link: "https://amzn.to/4a1lQh8" },
    { title: "Romantic Satin Robe with Lace Trim", link: "https://amzn.to/48mQUGW" },
    { title: "Silk Lace Bralette and Panty Set", link: "https://amzn.to/48bYcMt" },
    { title: "Lace Floral Lace Chemise Nightgown", link: "https://amzn.to/4r6nioR" },
    { title: "Premium Satin Robe with Lace Trim", link: "https://amzn.to/43GlGrP" },
    { title: "Sheer Lace Bralette and Panty Set", link: "https://amzn.to/4icWwXB" },
    { title: "Luxury Floral Lace Chemise Nightgown", link: "https://amzn.to/47PKZdk" },
    { title: "Romantic Satin Robe with Lace Trim", link: "https://amzn.to/4pju9JF" },
    { title: "Elegant Lace Bralette and Panty Set", link: "https://amzn.to/4o4H15q" },
    { title: "Romantic Floral Lace Chemise Nightgown", link: "https://amzn.to/43ANCxe" }
  ],
  'curvy-plus': [
    { title: "Elegant Plus Size Lingerie Sets", link: "https://amzn.to/3XD2Eii" },
    { title: "Seductive Plus Size Lace Babydolls", link: "https://amzn.to/4oap71l" },
    { title: "Romantic Plus Size Corset Bustiers", link: "https://amzn.to/49qcR99" },
    { title: "Premium Plus Size Lingerie Sets", link: "https://amzn.to/3X95OdD" },
    { title: "Premium Plus Size Lace Babydolls", link: "https://amzn.to/3XarshA" },
    { title: "Premium Plus Size Corset Bustiers", link: "https://amzn.to/4pjs7sS" },
    { title: "Sheer Plus Size Lingerie Sets", link: "https://amzn.to/3LVBFfk" },
    { title: "Sheer Plus Size Lace Babydolls", link: "https://amzn.to/4oJw36u" }
  ],
  'nightwear-luxury': [
    { title: "Seductive Satin Pajama Sets", link: "https://amzn.to/4ieENiC" },
    { title: "Lace Silk Cami & Shorts", link: "https://amzn.to/3LNwyOp" },
    { title: "Silk Luxury Satin Sleepwear", link: "https://amzn.to/4poJIzP" },
    { title: "Premium Satin Pajama Sets", link: "https://amzn.to/4ib0LTH" },
    { title: "Lace Silk Cami & Shorts", link: "https://amzn.to/3Xrayvr" },
    { title: "Sheer Luxury Satin Sleepwear", link: "https://amzn.to/44g5iyb" },
    { title: "Silk Satin Pajama Sets", link: "https://amzn.to/3LU7oxu" },
    { title: "Sheer Silk Cami & Shorts", link: "https://amzn.to/4r9yUXZ" },
    { title: "Seductive Luxury Satin Sleepwear", link: "https://amzn.to/3LIjgTr" },
    { title: "Lace Satin Pajama Sets", link: "https://amzn.to/48o79DA" }
  ],
  'seductive-occasion': [
    { title: "Sheer Bridal White Lace Lingerie", link: "https://amzn.to/4a3acT0" },
    { title: "Lace Valentine’s Day Lingerie", link: "https://amzn.to/484FB4W" },
    { title: "Seductive Red Lace Teddy", link: "https://amzn.to/3K54Ls4" },
    { title: "Romantic Black Strappy Lingerie Sets", link: "https://amzn.to/4oQV9jO" },
    { title: "Romantic Bridal White Lace Lingerie", link: "https://amzn.to/4833lGv" },
    { title: "Elegant Valentine’s Day Lingerie", link: "https://amzn.to/3LNyNRL" },
    { title: "Silk Red Lace Teddy", link: "https://amzn.to/44bfbxc" },
    { title: "Silk Black Strappy Lingerie Sets", link: "https://amzn.to/3X3fshU" }
  ],
  'shapewear': [
    { title: "Premium Lace Corset Tops", link: "https://amzn.to/3LVH8To" },
    { title: "Romantic Bustier Corsets", link: "https://amzn.to/4oTZpiG" },
    { title: "Seductive Tummy Control Bodysuits", link: "https://amzn.to/48p8WbB" },
    { title: "Premium Lace Corset Tops", link: "https://amzn.to/4i8OejH" },
    { title: "Silk Bustier Corsets", link: "https://amzn.to/4r9tVGR" },
    { title: "Luxury Tummy Control Bodysuits", link: "https://amzn.to/4iekKAT" },
    { title: "Lace Lace Corset Tops", link: "https://amzn.to/3X9Ibl9" },
    { title: "Sheer Bustier Corsets", link: "https://amzn.to/4o2DHI9" }
  ],
  'premium': [
    { title: "Lace Luxury Silk Lingerie", link: "https://amzn.to/485Dn5b" },
    { title: "Luxury High-End Lace Bodysuits", link: "https://amzn.to/43EM6tZ" },
    { title: "Luxury Premium Satin", link: "https://amzn.to/4oR0g3u" },
    { title: "Silk Luxury Silk Lingerie", link: "https://amzn.to/4oPU4J1" },
    { title: "Lace High-End Lace Bodysuits", link: "https://amzn.to/47T7v5b" },
    { title: "Silk Premium Satin", link: "https://amzn.to/3JUZvaB" },
    { title: "Luxury Luxury Silk Lingerie", link: "https://amzn.to/4oRM1M4" },
    { title: "Premium High-End Lace Bodysuits", link: "https://amzn.to/49p46w2" }
  ]
};

const generateRandomPrice = () => (Math.random() * (89.99 - 15.99) + 15.99).toFixed(2);
const generateRandomRating = () => (Math.random() * (5.0 - 3.5) + 3.5).toFixed(1);
const generateRandomReviews = () => Math.floor(Math.random() * 5000) + 120;

export const getProductsByCategory = async (category: Category): Promise<Product[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));

  const products: Product[] = [];
  const fixedItems = FIXED_PRODUCTS[category.id] || [];
  
  // Use fixed items if available, otherwise fallback to generation (not used in current setup)
  const count = fixedItems.length > 0 ? fixedItems.length : 8;

  for (let i = 0; i < count; i++) {
    let title = "";
    let affiliateLink = "";
    
    if (fixedItems.length > 0) {
        // Safety check for array bounds
        const item = fixedItems[i];
        if (item) {
            title = item.title;
            affiliateLink = item.link;
        }
    } else {
       const subtype = category.subtitles[i % category.subtitles.length] || "Lingerie Piece";
       const prefix = ["Elegant", "Seductive", "Luxury"][Math.floor(Math.random() * 3)];
       title = `${prefix} ${subtype}`;
       affiliateLink = `https://www.amazon.com/s?k=${encodeURIComponent(title)}&tag=${AMAZON_TAG}`;
    }

    // Determine image by checking if title contains any key from CUSTOM_IMAGES
    // Default image from random pool
    let image = IMAGES[(i + category.name.length) % IMAGES.length];
    
    // Find a matching key in CUSTOM_IMAGES
    const matchingKey = Object.keys(CUSTOM_IMAGES).find(key => title.includes(key));

    if (matchingKey) {
      const customVal = CUSTOM_IMAGES[matchingKey];
      if (Array.isArray(customVal)) {
        // Use a consistent hash of the title/index to pick an image from the array
        // to ensure the same product always gets the same image (mostly)
        // For this linear list, just cycling based on i is usually fine, but 
        // since multiple products might share the same key (e.g. "Lace Bodysuit Lingerie"),
        // we want to rotate through them.
        
        // Count how many times this key has appeared so far in this category loop to rotate
        // This is a simple heuristic.
        image = customVal[i % customVal.length];
      } else {
        image = customVal;
      }
    }

    products.push({
      id: `${category.id}-${i}`,
      title: title,
      price: parseFloat(generateRandomPrice()),
      rating: parseFloat(generateRandomRating()),
      reviews: generateRandomReviews(),
      image: image,
      category: category.id,
      affiliateLink: affiliateLink,
      description: "Experience ultimate comfort and seduction with this premium fabric blend designed to flatter your curves."
    });
  }

  return products;
};