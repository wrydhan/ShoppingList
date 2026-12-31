// Edit this file to change the list. Photos live in public/items.
export type Item = {
  id: string; name: string; brand: string; cat: "Bottoms" | "Tops" | "Sets" | "Belts" | "Parts";
  status: "want" | "got"; price: number | null; priceLabel?: string; img?: string;
  note: string; links: [string, string][]; top?: boolean;
};

const sw = "https://www.shakawear.com/products/";
const dv = "https://us.davril.com/products/";
const se = "https://7thearthstudios.com/products/";

export const CHECKED = "Dec 30, 2026";

export const items: Item[] = [
  { id: "tracksuit", name: "Nylon Tracksuit, black or gray", brand: "Corteiz x Nike", cat: "Sets", status: "want", price: null, priceLabel: "Resale price", img: "tracksuit", top: true,
    note: "Top want. Jacket + pants, black with reflective piping (gray is good too). Not in the current drop, so check resale or the next one. Ask me my size first.", links: [["Grailed", "https://www.grailed.com/shop?query=corteiz%20nike%20tracksuit"], ["StockX", "https://stockx.com/search?s=corteiz%20nike%20tracksuit"]] },
  { id: "sw-maxfleece", name: "Max Heavy Garment Dye Baggy Sweatpants", brand: "Shaka Wear", cat: "Bottoms", status: "want", price: 54.9, img: "sw-maxfleece",
    note: "Baggy heavyweight sweats. S to 2XL were in stock.", links: [["Shaka Wear", sw + "max-heavy-fleece-garment-dye-baggy-sweatpants"]] },
  { id: "sw-pleat", name: "Side Pleat Baggy Sweats", brand: "Shaka Wear", cat: "Bottoms", status: "want", price: 44.9, img: "sw-pleat",
    note: "S, M, XL were in stock. L and 2XL were out.", links: [["Shaka Wear", sw + "side-pleat-baggy-sweats"]] },
  { id: "sw-retro", name: "Retro Basketball Pants", brand: "Shaka Wear", cat: "Bottoms", status: "want", price: 40.9, img: "sw-retro",
    note: "S to XL were in stock. 2XL was out.", links: [["Shaka Wear", sw + "retro-basketball-pants"]] },
  { id: "sw-balloon", name: "3M Balloon Fleece Sweats", brand: "Shaka Wear", cat: "Bottoms", status: "want", price: 36.9, img: "sw-balloon",
    note: "Only S was in stock. Waiting on a restock.", links: [["Shaka Wear", sw + "3m-balloon-fleece-pants"]] },
  { id: "cernucci", name: "Textured Knit Oversized Sweatshirt, Navy", brand: "Cernucci", cat: "Tops", status: "want", price: 55.99, img: "cernucci",
    note: "Was $139.99. S and M were in stock, L was not. Also comes in off white and grey.", links: [["Cernucci", "https://us.cernucci.com/products/textured-knit-printed-sweatshirt-navy-blue"]] },
  { id: "corteiz-zip", name: "Mini Island Zip Hoodie, Silver Surfer", brand: "Corteiz", cat: "Tops", status: "want", price: 155, img: "corteiz-zip",
    note: "Gray. XS to L were in stock. Corteiz may show the price in your local currency.", links: [["Corteiz", "https://www.corteiz.com/products/mini-island-zip-hoodie-silver-surfer"]] },
  { id: "corteiz-pant", name: "Mini Island Sweatpant, Silver Surfer", brand: "Corteiz", cat: "Bottoms", status: "want", price: 145, img: "corteiz-pant",
    note: "Gray, matches the zip hoodie. XS to XL were in stock.", links: [["Corteiz", "https://www.corteiz.com/products/mini-island-sweatpant-silver-surfer"]] },
  { id: "belt-01", name: "Mechanik Belt 01, black", brand: "DAVRIL", cat: "Belts", status: "want", price: 120, img: "belt-01",
    note: "Any one of the Mechanik belts is great. No need for more than one.", links: [["DAVRIL", dv + "mechanik-belt-01"]] },
  { id: "belt-03", name: "Mechanik Belt 03, brown", brand: "DAVRIL", cat: "Belts", status: "want", price: 142, img: "belt-03",
    note: "Any one of the Mechanik belts is great. No need for more than one.", links: [["DAVRIL", dv + "mechanik-belt-03"]] },

  { id: "7e-zip", name: "520gsm Cropped Boxy Zip, Black", brand: "7th Earth Studios", cat: "Tops", status: "want", price: 89, img: "7e-zip",
    note: "Heavy cotton. S to 2XL were in stock.", links: [["7th Earth", se + "heavy-520-gsm-boxy-cropped-zip-black"]] },
  { id: "7e-sweats", name: "Pleated Baggy Sweats, Black", brand: "7th Earth Studios", cat: "Bottoms", status: "want", price: 79, img: "7e-sweats",
    note: "Heavyweight organic. The link says pre-order, shipping March 15.", links: [["7th Earth", se + "y33-designer-pleated-organic-sweatpants-520gsm-baggy-oversized-black-pre-order-ships-march-15th"]] },
  { id: "7e-denim", name: "D01 Basalt Barrel Denim", brand: "7th Earth Studios", cat: "Bottoms", status: "want", price: 88, img: "7e-denim",
    note: "15 oz organic denim. Waist 28 to 38.", links: [["7th Earth", se + "d01-basalt-15-oz-organic-barrel-cut-denim"]] },
  { id: "stardust", name: "Stardust Zip Hoodie, grey (size S)", brand: "DAVRIL on Depop", cat: "Tops", status: "want", price: 68.59, img: "stardust",
    note: "Resale, like new, one only, plus $6.49 shipping. This one is a size S, so check with me before buying.", links: [["Depop listing", "https://www.depop.com/products/jak2_bay-davril-supply-grey-stardust-zip-1fee/"]] },
  { id: "vintage-nike", name: "Vintage Baggy Nylon Track Pants", brand: "Nike", cat: "Bottoms", status: "want", price: 40, priceLabel: "About $30 to $50",
    note: "Black with white piping, used.", links: [["Depop", "https://www.depop.com/search/?q=vintage+nike+baggy+black+track+pants"], ["Grailed", "https://www.grailed.com/shop?query=vintage%20nike%20track%20pants"]] },

  { id: "sw-cropzip", name: "3M Fleece Crop Zip", brand: "Shaka Wear", cat: "Tops", status: "got", price: 59.9, img: "sw-cropzip",
    note: "Already mine. Please don't buy another.", links: [["Shaka Wear", sw + "3m-zip-up-hoodie"]] },
];

export type Piece = { id: string; name: string; brand: string; price: number; img: string; url: string };
const shaka = (id: string, name: string, price: number, slug: string): Piece => ({ id, brand: "Shaka Wear", name, price, img: id, url: sw + slug });
const cer = (id: string, name: string, price: number, slug: string): Piece => ({ id, brand: "Cernucci", name, price, img: id, url: "https://us.cernucci.com/products/" + slug });

const chain = cer("chain", "Iced & Polished Cuban Chain, 8mm", 65.99, "iced-polished-cuban-chain-8mm-white");
const lightJeans = shaka("jeans-light", "Soft Fade Denim, light wash", 59.9, "soft-fade-denim");
const redCap = shaka("cap-red", "New Era Snapback, red", 24.9, "conquer-or-die-shaka-wear-new-era-snapback");

export const fits: { name: string; img: string; art?: boolean; pieces: Piece[] }[] = [
  { name: "Blue SA tee", img: "fit-sa", pieces: [
    shaka("tee-washed", "Garment Dye Tee, Washed Denim", 19.9, "7-5oz-max-heavyweight-garment-dye-short-sleeve"),
    shaka("ls-cream", "Oversized Long Sleeve, Off White (under)", 22.9, "7-5oz-max-heavyweight-oversized-long-sleeve"),
    lightJeans, redCap, chain ] },
  { name: "White graphic zip", img: "fit-white-zip", art: true, pieces: [
    shaka("zip-white", "Cropped Zip Hoodie, Heather White", 59.9, "cropped-zip-hoodie"),
    shaka("jeans-lightballoon", "Balloon Denim, light wash", 59.9, "balloon-denim"),
    { id: "belt-01", brand: "DAVRIL", name: "Mechanik Belt 01, black", price: 120, img: "belt-01", url: dv + "mechanik-belt-01" },
    chain ] },
  { name: "LIVE long-sleeve", img: "fit-live", art: true, pieces: [
    shaka("ls-white", "Oversized Long Sleeve, White", 22.9, "7-5oz-max-heavyweight-oversized-long-sleeve"),
    lightJeans, redCap,
    cer("pendant", "Iced Cherub Pendant Necklace", 37.99, "iced-cherub-pendant-necklace-20mm-white") ] },
  { name: "Navy varsity tee", img: "fit-navy", art: true, pieces: [
    shaka("tee-navy", "Garment Dye Tee, Midnight Navy", 19.9, "7-5oz-max-heavyweight-garment-dye-short-sleeve"),
    shaka("ls-grey", "Max Heavyweight Long Sleeve, Heather Grey (under)", 17.9, "7-5oz-max-heavyweight-long-sleeve"),
    shaka("jeans-indigo", "Balloon Raw Denim, indigo", 49.9, "balloon-raw-denim"),
    chain ] },
  { name: "Washed black zip", img: "fit-black", art: true, pieces: [
    shaka("zip-black", "Heavy Garment Dye Double Zip Hoodie, Shadow", 59.9, "12-0oz-max-heavy-fleece-garment-dye-double-zip-hoodie"),
    shaka("tee-black", "Oversized Tee, Off Black", 19.9, "7-5oz-max-heavyweight-oversized-tee"),
    shaka("jeans-black", "Soft Fade Denim, black", 59.9, "soft-fade-denim"),
    chain ] },
];

export const stores: [string, string, string][] = [
  ["Art-e-ficial", "https://art-e-ficial.com/pages/shop-here", "Sweaters and sweatshirts"],
  ["Saalt Studio", "https://saaltstudio.com/", ""],
  ["DAVRIL", "https://us.davril.com/", "Belts, zips"],
  ["Common Hype", "https://commonhype.com/collections/shop-all-common-hype", ""],
  ["Cernucci", "https://us.cernucci.com/collections/mens-clothing", ""],
  ["Corteiz", "https://www.corteiz.com/password", "Drop-based"],
  ["Shaka Wear", "https://www.shakawear.com/", "Heavyweight basics"],
  ["Blacktailor", "https://blacktailor.com/collections/sale", "Sale hoodies"],
  ["Tombogo", "https://www.tombogo.com/collections/all", ""],
  ["Project ISR", "https://projectisr.com/", ""],
  ["Moonlight Mansion", "https://moonlightmansion.com/collections/all-products", ""],
  ["No Faith Studios", "https://nofaithstudios.com/collections/jackets?page=3", "Jackets"],
  ["Troubled Waters", "https://troubled-waters.org/collections/all?page=3", ""],
  ["7th Earth Studios", "https://7thearthstudios.com/collections/all", "Organic heavyweight blanks"],
];

// Cheaper Shaka Wear stand-ins, keyed by item id.
const sk = (id: string, img: string, name: string, price: number, slug: string): Piece => ({ id, img, brand: "Shaka Wear", name, price, url: sw + slug });
const shoelace = sk("swap-shoelace", "sw-shoelace", "Shoelace Belt", 10.9, "shoelace-belt");

export const swaps: Record<string, Piece[]> = {
  tracksuit: [
    sk("swap-track-jacket", "sw-track-jacket", "Nylon Track Jacket, black/white", 31.9, "nylon-track-suit-jacket"),
    sk("swap-track-pants", "sw-track-pants", "Nylon Track Pants, black/white", 24.9, "nylon-track-suit-pants")],
  cernucci: [sk("swap-crewneck", "sw-crewneck", "Heavy Garment Dye Crewneck", 54.9, "13-5oz-max-heavy-fleece-garment-dye-crewneck")],
  "corteiz-zip": [sk("zip-white", "zip-white", "Cropped Zip Hoodie, Heather White", 59.9, "cropped-zip-hoodie")],
  "corteiz-pant": [sk("swap-pleated", "sw-pleated", "Pleated Sweatpants, Heather White", 48.9, "pleated-sweat-pants")],
  "belt-01": [shoelace],
  "belt-03": [shoelace],
  "7e-zip": [sk("swap-zip-black", "sw-zip-black", "Cropped Zip Hoodie, black", 59.9, "cropped-zip-hoodie")],
  "7e-sweats": [sk("swap-sweats-black", "sw-sweats-black", "Heavy Garment Dye Sweatpants, black", 48.9, "13-5oz-max-heavy-fleece-garment-dye-sweatpants")],
  "7e-denim": [sk("swap-denim-black", "sw-denim-black", "Balloon Denim, washed black", 59.9, "balloon-denim")],
  stardust: [sk("swap-zip-navy", "sw-zip-navy", "Heavy Double Zip Hoodie, navy", 59.9, "12-0oz-max-heavy-fleece-garment-dye-double-zip-hoodie")],
  "vintage-nike": [sk("swap-track-pants", "sw-track-pants", "Nylon Track Pants, black/white", 24.9, "nylon-track-suit-pants")],
};

export const carParts: Item[] = [
  { id: "oil-cooler", name: "16 Row Oil Cooler Kit with Thermostatic Sandwich Plate", brand: "eBay", cat: "Parts", status: "want", price: 122.19,
    note: "For the MR2. New, free shipping. Universal kit (3/4-16 and M20 adapters), so check fitment before ordering.", links: [["eBay listing", "https://www.ebay.com/itm/188071893929"]] },
  { id: "short-shifter", name: "Short Shifter, 00-05 MR2 Spyder manual", brand: "eBay", cat: "Parts", status: "want", price: 69,
    note: "For the MR2. New, free shipping. Only 2 were left.", links: [["eBay listing", "https://www.ebay.com/itm/224545447413"]] },
];
