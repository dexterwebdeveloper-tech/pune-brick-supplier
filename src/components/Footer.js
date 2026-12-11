


import React from "react";

import "./Footer.css";

/* =========================================
   COMPANY CONTACT DETAILS
========================================= */

const CONTACT = {
  name: "Pune Brick Supplier",
  phone: "+91 9075153184",
  phoneLink: "tel:+919075153184",
  whatsapp: "919075153184",
  email: "sales@punebricksupplier.com",
  website: "https://www.punebricksupplier.com/",
  location: "Pune & Pimpri Chinchwad, Maharashtra, India",
};

/* =========================================
   FOOTER MENU LINKS
========================================= */

const footerMenus = [
  {
    title: "Our Products",
    icon: "fas fa-cubes",
    links: [
     {
    name: "Bricks Suppliers in Pune",
    path: "/bricks-suppliers-in-pune",
  },
  {
    name: "Brick Manufacturers in Pune",
    path: "/brick-manufacturers-in-pune",
  },
  {
    name: "Brick Dealers in Pune",
    path: "/brick-dealers-in-pune",
  },
  {
    name: "Bricks in Pune",
    path: "/bricks-in-pune",
  },
  {
    name: "Best Bricks Suppliers in Pune",
    path: "/best-bricks-suppliers-in-pune",
  },
  {
    name: "Bricks Manufacturers and Suppliers in Pune",
    path: "/bricks-manufacturers-and-suppliers-in-pune",
  },
  {
    name: "Wholesale Bricks Suppliers in Pune",
    path: "/wholesale-bricks-suppliers-in-pune",
  },
  {
    name: "Construction Bricks Suppliers in Pune",
    path: "/construction-bricks-suppliers-in-pune",
  },
  {
    name: "Building Bricks Suppliers in Pune",
    path: "/building-bricks-suppliers-in-pune",
  },
  {
    name: "Brick Suppliers Near Me Pune",
    path: "/brick-suppliers-near-me-pune",
  },
  {
    name: "Bricks Dealers Near Me Pune",
    path: "/bricks-dealers-near-me-pune",
  },
  {
    name: "Bricks Factory in Pune",
    path: "/bricks-factory-in-pune",
  },
  {
    name: "Bricks Distributor in Pune",
    path: "/bricks-distributor-in-pune",
  },
  {
    name: "Affordable Bricks Suppliers in Pune",
    path: "/affordable-bricks-suppliers-in-pune",
  },
  {
    name: "Top Brick Manufacturers in Pune",
    path: "/top-brick-manufacturers-in-pune",
  },
  {
    name: "Red Bricks Price in Pune",
    path: "/red-bricks-price-in-pune",
  },
  {
    name: "6 Inch Red Brick Price in Pune",
    path: "/6-inch-red-brick-price-in-pune",
  },
  {
    name: "Red Brick Price Pune",
    path: "/red-brick-price-pune",
  },
  {
    name: "Red Bricks Suppliers in Pune",
    path: "/red-bricks-suppliers-in-pune",
  },
  {
    name: "Fly Ash Bricks Manufacturers in Pune",
    path: "/fly-ash-bricks-manufacturers-in-pune",
  },
  {
    name: "Clay Bricks Suppliers in Pune",
    path: "/clay-bricks-suppliers-in-pune",
  },
  {
    name: "Cement Bricks Manufacturers in Pune",
    path: "/cement-bricks-manufacturers-in-pune",
  },
  {
    name: "AAC Blocks Suppliers in Pune",
    path: "/aac-blocks-suppliers-in-pune",
  },
  {
    name: "Concrete Bricks Suppliers in Pune",
    path: "/concrete-bricks-suppliers-in-pune",
  },
  {
    name: "Hollow Bricks Suppliers in Pune",
    path: "/hollow-bricks-suppliers-in-pune",
  },
  {
    name: "Solid Bricks Manufacturers in Pune",
    path: "/solid-bricks-manufacturers-in-pune",
  },
  {
    name: "Lightweight Bricks Suppliers in Pune",
    path: "/lightweight-bricks-suppliers-in-pune",
  },
  {
    name: "Eco Friendly Bricks Manufacturers in Pune",
    path: "/eco-friendly-bricks-manufacturers-in-pune",
  },
  {
    name: "Wire Cut Bricks Suppliers in Pune",
    path: "/wire-cut-bricks-suppliers-in-pune",
  },
  {
    name: "Fire Bricks Dealers in Pune",
    path: "/fire-bricks-dealers-in-pune",
  },
  {
    name: "CLC Blocks Suppliers in Pune",
    path: "/clc-blocks-suppliers-in-pune",
  },
  {
    name: "Concrete Blocks Manufacturers in Pune",
    path: "/concrete-blocks-manufacturers-in-pune",
  },
  {
    name: "Bricks Price in Pune",
    path: "/bricks-price-in-pune",
  },
  {
    name: "Fly Ash Bricks Price in Pune",
    path: "/fly-ash-bricks-price-in-pune",
  },
  {
    name: "Cement Bricks Price in Pune",
    path: "/cement-bricks-price-in-pune",
  },
  {
    name: "AAC Blocks Price in Pune",
    path: "/aac-blocks-price-in-pune",
  },
  {
    name: "Bricks Rate in Pune Today",
    path: "/bricks-rate-in-pune-today",
  },
  {
    name: "1000 Bricks Price in Pune",
    path: "/1000-bricks-price-in-pune",
  },
  {
    name: "Construction Bricks Price in Pune",
    path: "/construction-bricks-price-in-pune",
  },
  {
    name: "Bricks Wholesale Price in Pune",
    path: "/bricks-wholesale-price-in-pune",
  },
  {
    name: "Low Cost Bricks Suppliers in Pune",
    path: "/low-cost-bricks-suppliers-in-pune",
  },
  {
    name: "Cheapest Bricks Suppliers in Pune",
    path: "/cheapest-bricks-suppliers-in-pune",
  },
  {
    name: "Bricks Per Piece Price in Pune",
    path: "/bricks-per-piece-price-in-pune",
  },
  {
    name: "Bulk Bricks Suppliers in Pune",
    path: "/bulk-bricks-suppliers-in-pune",
  },
  {
    name: "Buy Bricks Online in Pune",
    path: "/buy-bricks-online-in-pune",
  },
  {
    name: "Bricks Suppliers in Pimpri Chinchwad",
    path: "/bricks-suppliers-in-pimpri-chinchwad",
  },
  {
    name: "Bricks Manufacturers in PCMC",
    path: "/bricks-manufacturers-in-pcmc",
  },
  {
    name: "Bricks Suppliers in Chakan",
    path: "/bricks-suppliers-in-chakan",
  },
  {
    name: "Bricks Suppliers in Moshi",
    path: "/bricks-suppliers-in-moshi",
  },
  {
    name: "Bricks Suppliers in Bhosari",
    path: "/bricks-suppliers-in-bhosari",
  },
  {
    name: "Bricks Suppliers in Talegaon Dabhade",
    path: "/bricks-suppliers-in-talegaon-dabhade",
  },
   {
    name: "Bricks Suppliers in Alandi",
    path: "/bricks-suppliers-in-alandi",
  },
  {
    name: "Bricks Suppliers in Charholi",
    path: "/bricks-suppliers-in-charholi",
  },
  {
    name: "Bricks Suppliers in Wagholi",
    path: "/bricks-suppliers-in-wagholi",
  },
  {
    name: "Bricks Suppliers in Kharadi",
    path: "/bricks-suppliers-in-kharadi",
  },
  {
    name: "Bricks Suppliers in Hadapsar",
    path: "/bricks-suppliers-in-hadapsar",
  },
  {
    name: "Bricks Suppliers in Hinjawadi",
    path: "/bricks-suppliers-in-hinjawadi",
  },
  {
    name: "Bricks Suppliers in Wakad",
    path: "/bricks-suppliers-in-wakad",
  },
  {
    name: "Bricks Suppliers in Ravet",
    path: "/bricks-suppliers-in-ravet",
  },
  {
    name: "Bricks Suppliers in Punawale",
    path: "/bricks-suppliers-in-punawale",
  },
  {
    name: "Bricks Suppliers in Baner",
    path: "/bricks-suppliers-in-baner",
  },
  {
    name: "Bricks Suppliers in Bavdhan",
    path: "/bricks-suppliers-in-bavdhan",
  },
  {
    name: "Bricks Suppliers in Pirangut",
    path: "/bricks-suppliers-in-pirangut",
  },
  {
    name: "Bricks Suppliers in Uruli Kanchan",
    path: "/bricks-suppliers-in-uruli-kanchan",
  },
  {
    name: "Bricks Suppliers in Ranjangaon",
    path: "/bricks-suppliers-in-ranjangaon",
  },
    {
    name: "Bricks Suppliers in Shirur",
    path: "/bricks-suppliers-in-shirur",
  },
  {
    name: "Bricks Suppliers in Shikrapur",
    path: "/bricks-suppliers-in-shikrapur",
  },
  {
    name: "Bricks Suppliers in Lonikand",
    path: "/bricks-suppliers-in-lonikand",
  },
  {
    name: "Bricks Manufacturers in Markal",
    path: "/bricks-manufacturers-in-markal",
  },
  {
    name: "Bricks Suppliers in Khed Shivapur",
    path: "/bricks-suppliers-in-khed-shivapur",
  },
  {
    name: "Bricks Home Delivery in Pune",
    path: "/bricks-home-delivery-in-pune",
  },
  {
    name: "Bricks Suppliers for Builders in Pune",
    path: "/bricks-suppliers-for-builders-in-pune",
  },
  {
    name: "Bricks Suppliers for Construction Projects in Pune",
    path: "/bricks-suppliers-for-construction-projects-in-pune",
  },
  {
    name: "Building Material Suppliers in Pune",
    path: "/building-material-suppliers-in-pune",
  },
  {
    name: "Bricks Suppliers Near Me PCMC",
    path: "/bricks-suppliers-near-me-pcmc",
  },
  {
    name: "Cement Bricks Suppliers in Pune",
    path: "/cement-bricks-suppliers-in-pune",
  },
  {
    name: "Bricks Suppliers in Mulshi",
    path: "/bricks-suppliers-in-mulshi",
  },
  {
    name: "Bricks Suppliers in Maval",
    path: "/bricks-suppliers-in-maval",
  },
  {
    name: "Bricks Suppliers in Khed",
    path: "/bricks-suppliers-in-khed",
  },
  {
    name: "Bricks Suppliers in Junnar",
    path: "/bricks-suppliers-in-junnar",
  },
  {
    name: "Bricks Suppliers in Ambegaon",
    path: "/bricks-suppliers-in-ambegaon",
  },
  {
    name: "Bricks Suppliers in Purandar",
    path: "/bricks-suppliers-in-purandar",
  },
  {
    name: "Bricks Suppliers in Daund",
    path: "/bricks-suppliers-in-daund",
  },
  {
    name: "Bricks Suppliers in Bhor",
    path: "/bricks-suppliers-in-bhor",
  },
  {
    name: "Bricks Suppliers in Velhe (Rajgad)",
    path: "/bricks-suppliers-in-velhe-rajgad",
  },
  {
    name: "Bricks Suppliers in Baramati",
    path: "/bricks-suppliers-in-baramati",
  },
  {
    name: "Bricks Suppliers in Indapur",
    path: "/bricks-suppliers-in-indapur",
  },
      {
    name: "Bricks Suppliers in Kothrud",
    path: "/bricks-suppliers-in-kothrud",
  },
 
    ],
  },
  {
    title: "Our Services",
    icon: "fas fa-industry",
    links: [
   

   {
    name: "Bricks Suppliers in Shivajinagar",
    path: "/bricks-suppliers-in-shivajinagar",
  },
  {
    name: "Bricks Suppliers in Swargate",
    path: "/bricks-suppliers-in-swargate",
  },
  {
    name: "Bricks Suppliers in Bibwewadi",
    path: "/bricks-suppliers-in-bibwewadi",
  },
  {
    name: "Bricks Suppliers in Katraj",
    path: "/bricks-suppliers-in-katraj",
  },
  {
    name: "Bricks Suppliers in Dhankawadi",
    path: "/bricks-suppliers-in-dhankawadi",
  },
  {
    name: "Bricks Suppliers in Kondhwa",
    path: "/bricks-suppliers-in-kondhwa",
  },
  {
    name: "Bricks Suppliers in Loni Kalbhor",
    path: "/bricks-suppliers-in-loni-kalbhor",
  },
  {
    name: "Bricks Suppliers in Theur",
    path: "/bricks-suppliers-in-theur",
  },
  {
    name: "Bricks Suppliers in Manjari",
    path: "/bricks-suppliers-in-manjari",
  },

  {
    name: "Bricks Suppliers in Fursungi",
    path: "/bricks-suppliers-in-fursungi",
  },
  {
    name: "Bricks Suppliers in Khadakwasla",
    path: "/bricks-suppliers-in-khadakwasla",
  },
  {
    name: "Bricks Suppliers in Khadki",
    path: "/bricks-suppliers-in-khadki",
  },
  {
    name: "Bricks Suppliers in Paud",
    path: "/bricks-suppliers-in-paud",
  },

  {
    name: "Bricks Suppliers in Marunji",
    path: "/bricks-suppliers-in-marunji",
  },
  {
    name: "Bricks Suppliers in Maan",
    path: "/bricks-suppliers-in-maan",
  },
  {
    name: "Bricks Suppliers in Bhugaon",
    path: "/bricks-suppliers-in-bhugaon",
  },
  {
    name: "Bricks Suppliers in Bhukum",
    path: "/bricks-suppliers-in-bhukum",
  },
  {
    name: "Bricks Suppliers in Lavale",
    path: "/bricks-suppliers-in-lavale",
  },
  {
    name: "Bricks Suppliers in Ghotawade",
    path: "/bricks-suppliers-in-ghotawade",
  },
  {
    name: "Bricks Suppliers in Lonavala",
    path: "/bricks-suppliers-in-lonavala",
  },
  {
    name: "Bricks Suppliers in Kamshet",
    path: "/bricks-suppliers-in-kamshet",
  },
  {
    name: "Bricks Suppliers in Vadgaon Maval",
    path: "/bricks-suppliers-in-vadgaon-maval",
  },
  {
    name: "Bricks Suppliers in Somatane",
    path: "/bricks-suppliers-in-somatane",
  },
  {
    name: "Bricks Suppliers in Kanhe",
    path: "/bricks-suppliers-in-kanhe",
  },
  {
    name: "Bricks Suppliers in Takwe Budruk",
    path: "/bricks-suppliers-in-takwe-budruk",
  },
  {
    name: "Bricks Suppliers in Rajgurunagar",
    path: "/bricks-suppliers-in-rajgurunagar",
  },
 
  {
    name: "Bricks Suppliers in Markal",
    path: "/bricks-suppliers-in-markal",
  },
  {
    name: "Bricks Suppliers in Kuruli",
    path: "/bricks-suppliers-in-kuruli",
  },
  {
    name: "Bricks Suppliers in Mahalunge Ingale",
    path: "/bricks-suppliers-in-mahalunge-ingale",
  },
  {
    name: "Bricks Suppliers in Kharabwadi",
    path: "/bricks-suppliers-in-kharabwadi",
  },
  {
    name: "Bricks Suppliers in Shikrapur Road Chakan",
    path: "/bricks-suppliers-in-shikrapur-road-chakan",
  },
  {
    name: "Bricks Suppliers in Narayangaon",
    path: "/bricks-suppliers-in-narayangaon",
  },
  {
    name: "Bricks Suppliers in Otur",
    path: "/bricks-suppliers-in-otur",
  },
  {
    name: "Bricks Suppliers in Alephata",
    path: "/bricks-suppliers-in-alephata",
  },
  {
    name: "Bricks Suppliers in Alandi Road Narayangaon",
    path: "/bricks-suppliers-in-alandi-road-narayangaon",
  },
  {
    name: "Bricks Suppliers in Belhe",
    path: "/bricks-suppliers-in-belhe",
  },
  {
    name: "Bricks Suppliers in Manchar",
    path: "/bricks-suppliers-in-manchar",
  },
  {
    name: "Bricks Suppliers in Ghodegaon",
    path: "/bricks-suppliers-in-ghodegaon",
  },
  {
    name: "Bricks Suppliers in Peth",
    path: "/bricks-suppliers-in-peth",
  },
  {
    name: "Bricks Suppliers in Kalamb",
    path: "/bricks-suppliers-in-kalamb",
  },
  {
    name: "Bricks Suppliers in Awasari",
    path: "/bricks-suppliers-in-awasari",
  },
  {
    name: "Bricks Suppliers in Landewadi",
    path: "/bricks-suppliers-in-landewadi",
  },
  {
    name: "Bricks Suppliers in Ranjangaon MIDC",
    path: "/bricks-suppliers-in-ranjangaon-midc",
  },
  {
    name: "Bricks Suppliers in Karegaon",
    path: "/bricks-suppliers-in-karegaon",
  },
  {
    name: "Bricks Suppliers in Sanaswadi",
    path: "/bricks-suppliers-in-sanaswadi",
  },
  {
    name: "Bricks Suppliers in Talegaon Dhamdhere",
    path: "/bricks-suppliers-in-talegaon-dhamdhere",
  },
  {
    name: "Bricks Suppliers in Nhavare",
    path: "/bricks-suppliers-in-nhavare",
  },
  {
    name: "Bricks Suppliers in Pabal",
    path: "/bricks-suppliers-in-pabal",
  },
  {
    name: "Bricks Suppliers in Koregaon Bhima",
    path: "/bricks-suppliers-in-koregaon-bhima",
  },
  {
    name: "Bricks Suppliers in Yavat",
    path: "/bricks-suppliers-in-yavat",
  },
  {
    name: "Bricks Suppliers in Kedgaon",
    path: "/bricks-suppliers-in-kedgaon",
  },
  {
    name: "Bricks Suppliers in Chaufula",
    path: "/bricks-suppliers-in-chaufula",
  },
  {
    name: "Bricks Suppliers in Patas",
    path: "/bricks-suppliers-in-patas",
  },
  {
    name: "Bricks Suppliers in Kurkumbh MIDC",
    path: "/bricks-suppliers-in-kurkumbh-midc",
  },
  {
    name: "Bricks Suppliers in Rahu",
    path: "/bricks-suppliers-in-rahu",
  },
  {
    name: "Bricks Suppliers in Varvand",
    path: "/bricks-suppliers-in-varvand",
  },
  {
    name: "Brics Suppliers in Bhigwan Road Daund",
    path: "/brics-suppliers-in-bhigwan-road-daund",
  },
  {
    name: "Bricks Suppliers in Saswad",
    path: "/bricks-suppliers-in-saswad",
  },
  {
    name: "Bricks Suppliers in Jejuri",
    path: "/bricks-suppliers-in-jejuri",
  },
  {
    name: "Bricks Suppliers in Dive",
    path: "/bricks-suppliers-in-dive",
  },
  {
    name: "Bricks Suppliers in Nira",
    path: "/bricks-suppliers-in-nira",
  },
  {
    name: "Bricks Suppliers in Walhe",
    path: "/bricks-suppliers-in-walhe",
  },
  {
    name: "Bricks Suppliers in Parinche",
    path: "/bricks-suppliers-in-parinche",
  },
  {
    name: "Red-AAC-Fly Ash-Cement Brick Supply in Pune",
    path: "/red-aac-fly-ash-cement-brick-supply-in-pune",
  },
  {
    name: "Red-AAC-Fly Ash-Cement Brick Supply in Pimpri-Chinchwad",
    path: "/red-aac-fly-ash-cement-brick-supply-in-pimpri-chinchwad",
  },
  {
    name: "Brick Manufacturers in Pimpri Chinchwad",
    path: "/brick-manufacturers-in-pimpri-chinchwad",
  },
  {
    name: "Brick Dealers in Pimpri Chinchwad",
    path: "/brick-dealers-in-pimpri-chinchwad",
  },
  {
    name: "Bricks in Pimpri Chinchwad",
    path: "/bricks-in-pimpri-chinchwad",
  },
  {
    name: "Best Bricks Suppliers in Pimpri Chinchwad",
    path: "/best-bricks-suppliers-in-pimpri-chinchwad",
  },
  {
    name: "Bricks Manufacturers and Suppliers in Pimpri Chinchwad",
    path: "/bricks-manufacturers-and-suppliers-in-pimpri-chinchwad",
  },
  {
    name: "Wholesale Bricks Suppliers in Pimpri Chinchwad",
    path: "/wholesale-bricks-suppliers-in-pimpri-chinchwad",
  },
  {
    name: "Construction Bricks Suppliers in Pimpri Chinchwad",
    path: "/construction-bricks-suppliers-in-pimpri-chinchwad",
  },
  {
    name: "Building Bricks Suppliers in Pimpri Chinchwad",
    path: "/building-bricks-suppliers-in-pimpri-chinchwad",
  },
  {
    name: "Bricks Suppliers Near Me Pimpri Chinchwad",
    path: "/bricks-suppliers-near-me-pimpri-chinchwad",
  },
  {
    name: "Brick Factory in Pimpri Chinchwad",
    path: "/brick-factory-in-pimpri-chinchwad",
  },

 
    ],
  },




  
  {
    title: "Our Services",
    icon: "fas fa-link",
    links: [
       {
    name: "Bricks Suppliers in Chinchwad",
    path: "/bricks-suppliers-in-chinchwad",
  },
   {
    name: "Bricks Suppliers in Chikhali",
    path: "/bricks-suppliers-in-chikhali",
  },
  {
    name: "Bricks Suppliers in Tathawade",
    path: "/bricks-suppliers-in-tathawade",
  },
  {
    name: "Bricks Suppliers in Kiwale",
    path: "/bricks-suppliers-in-kiwale",
  },
  {
    name: "Bricks Suppliers in Nigdi",
    path: "/bricks-suppliers-in-nigdi",
  },
  {
    name: "Bricks Suppliers in Akurdi",
    path: "/bricks-suppliers-in-akurdi",
  },
  {
    name: "Bricks Suppliers in Pradhikaran",
    path: "/bricks-suppliers-in-pradhikaran",
  },
  {
    name: "Bricks Suppliers in Pimple Saudagar",
    path: "/bricks-suppliers-in-pimple-saudagar",
  },
  {
    name: "Bricks Suppliers in Pimple Gurav",
    path: "/bricks-suppliers-in-pimple-gurav",
  },
  {
    name: "Bricks Suppliers in Pimple Nilakh",
    path: "/bricks-suppliers-in-pimple-nilakh",
  },
  {
    name: "Bricks Suppliers in Rahatani",
    path: "/bricks-suppliers-in-rahatani",
  },
  {
    name: "Bricks Suppliers in Kalewadi",
    path: "/bricks-suppliers-in-kalewadi",
  },
  {
    name: "Bricks Suppliers in Thergaon",
    path: "/bricks-suppliers-in-thergaon",
  },
  {
    name: "Bricks Suppliers in Dighi",
    path: "/bricks-suppliers-in-dighi",
  },
  {
    name: "Bricks Suppliers in Charholi Budruk",
    path: "/bricks-suppliers-in-charholi-budruk",
  },
  {
    name: "Bricks Suppliers in Bopkhel",
    path: "/bricks-suppliers-in-bopkhel",
  },
  {
    name: "Bricks Suppliers in Kasarwadi",
    path: "/bricks-suppliers-in-kasarwadi",
  },
  {
    name: "Bricks Suppliers in Phugewadi",
    path: "/bricks-suppliers-in-phugewadi",
  },
  {
    name: "Bricks Suppliers in Dapodi Pune",
    path: "/bricks-suppliers-in-dapodi-pune",
  },
  {
    name: "Bricks Suppliers in Sangvi",
    path: "/bricks-suppliers-in-sangvi",
  },
  {
    name: "Bricks Suppliers in New Sangvi",
    path: "/bricks-suppliers-in-new-sangvi",
  },
  {
    name: "Bricks Suppliers in Old Sangvi",
    path: "/bricks-suppliers-in-old-sangvi",
  },
  {
    name: "Bricks Suppliers in Talawade",
    path: "/bricks-suppliers-in-talawade",
  },
  {
    name: "Bricks Suppliers in Mamurdi",
    path: "/bricks-suppliers-in-mamurdi",
  },
  {
    name: "Bricks Suppliers in Jadhavwadi",
    path: "/bricks-suppliers-in-jadhavwadi",
  },
  {
    name: "Bricks Suppliers in Indrayani Nagar",
    path: "/bricks-suppliers-in-indrayani-nagar",
  },
  {
    name: "Bricks Suppliers in Sant Tukaram Nagar",
    path: "/bricks-suppliers-in-sant-tukaram-nagar",
  },
  {
    name: "Bricks Suppliers in Nehrunagar",
    path: "/bricks-suppliers-in-nehrunagar",
  },
  {
    name: "Bricks Suppliers in Yamunanagar",
    path: "/bricks-suppliers-in-yamunanagar",
  },
  {
    name: "Bricks Suppliers in Morewadi",
    path: "/bricks-suppliers-in-morewadi",
  },
  {
    name: "Bricks Suppliers in Chinchwadgaon",
    path: "/bricks-suppliers-in-chinchwadgaon",
  },
  {
    name: "Bricks Suppliers in Pimpri Gaon",
    path: "/bricks-suppliers-in-pimpri-gaon",
  },
  {
    name: "Bricks Suppliers in Pimpri Colony",
    path: "/bricks-suppliers-in-pimpri-colony",
  },
  {
    name: "Bricks Suppliers in Keshav Nagar Chinchwad",
    path: "/bricks-suppliers-in-keshav-nagar-chinchwad",
  },
  {
    name: "Bricks Suppliers in Walhekarwadi",
    path: "/bricks-suppliers-in-walhekarwadi",
  },
  {
    name: "Bricks Suppliers in Ganesh Nagar Bhosari",
    path: "/bricks-suppliers-in-ganesh-nagar-bhosari",
  },
  {
    name: "Bricks Suppliers in Landewadi Bhosari",
    path: "/bricks-suppliers-in-landewadi-bhosari",
  },
  {
    name: "Bricks Suppliers in Wadmukhwadi",
    path: "/bricks-suppliers-in-wadmukhwadi",
  },
  {
    name: "Bricks Suppliers in Chikhali Patil Nagar",
    path: "/bricks-suppliers-in-chikhali-patil-nagar",
  },
  {
    name: "Bricks Suppliers in Kudalwadi",
    path: "/bricks-suppliers-in-kudalwadi",
  },
  {
    name: "Bricks Suppliers in Triveni Nagar",
    path: "/bricks-suppliers-in-triveni-nagar",
  },
  {
    name: "Bricks Suppliers in Chinchwad MIDC",
    path: "/bricks-suppliers-in-chinchwad-midc",
  },
  {
    name: "Bricks Suppliers in Bhosari MIDC",
    path: "/bricks-suppliers-in-bhosari-midc",
  },
  {
    name: "Bricks Suppliers in Talawade MIDC",
    path: "/bricks-suppliers-in-talawade-midc",
  },
  {
    name: "Bricks Suppliers in Spine Road",
    path: "/bricks-suppliers-in-spine-road",
  },
  {
    name: "Bricks Suppliers in Dange Chowk",
    path: "/bricks-suppliers-in-dange-chowk",
  },
  {
    name: "Bricks Suppliers in Nashik Phata",
    path: "/bricks-suppliers-in-nashik-phata",
  },
  {
    name: "Bricks Suppliers in Bhakti Shakti Nigdi",
    path: "/bricks-suppliers-in-bhakti-shakti-nigdi",
  },
  {
    name: "Bricks Suppliers in Vallabh Nagar",
    path: "/bricks-suppliers-in-vallabh-nagar",
  },
  {
    name: "Bricks Suppliers in Dehu Road",
    path: "/bricks-suppliers-in-dehu-road",
  },
  {
    name: "Bricks Suppliers in Somatane Phata",
    path: "/bricks-suppliers-in-somatane-phata",
  },
  {
    name: "Bricks Suppliers in Mahalunge",
    path: "/bricks-suppliers-in-mahalunge",
  },
  {
    name: "Bricks Suppliers in Chimbali",
    path: "/bricks-suppliers-in-chimbali",
  },
  {
    name: "Fly Ash Bricks Suppliers in Talawade MIDC",
    path: "/fly-ash-bricks-suppliers-in-talawade-midc",
  },
  {
    name: "Clay Bricks Suppliers in Talawade MIDC",
    path: "/clay-bricks-suppliers-in-talawade-midc",
  },
  {
    name: "Paving Blocks Suppliers in Talawade MIDC",
    path: "/paving-blocks-suppliers-in-talawade-midc",
  },
  {
    name: "Red Clay Bricks Suppliers in Talawade MIDC",
    path: "/red-clay-bricks-suppliers-in-talawade-midc",
  },
  {
    name: "Siporex Blocks Suppliers in Talawade MIDC",
    path: "/siporex-blocks-suppliers-in-talawade-midc",
  },
  {
    name: "AAC Blocks Suppliers in Talawade MIDC",
    path: "/aac-blocks-suppliers-in-talawade-midc",
  },
  {
    name: "Cement Bricks Suppliers in Talawade MIDC",
    path: "/cement-bricks-suppliers-in-talawade-midc",
  },
  {
    name: "Red Bricks 9 Inch Brick in Pune",
    path: "/red-bricks-9-inch-brick-in-pune",
  },
  {
    name: "6 Inch Red Brick Size in Inches Supplier in Pune",
    path: "/6-inch-red-brick-size-in-inches-supplier-in-pune",
  },
  {
    name: "4 Inch Brick Supplier in Pune",
    path: "/4-inch-brick-supplier-in-pune",
  },
  {
    name: "Fly Ash Bricks Suppliers in Pune",
    path: "/fly-ash-bricks-suppliers-in-pune",
  },

  {
    name: "Paver Block Suppliers in Pune",
    path: "/paver-block-suppliers-in-pune",
  },
  {
    name: "Red Clay Brick Suppliers in Pune",
    path: "/red-clay-brick-suppliers-in-pune",
  },
  {
    name: "Siporex Block Suppliers in Pune",
    path: "/siporex-block-suppliers-in-pune",
  },
  {
    name: "Cement Bricks Supplier in Pune",
    path: "/cement-bricks-supplier-in-pune",
  },
  {
    name: "Red Bricks 9 Inch Brick Supplier in PCMC",
    path: "/red-bricks-9-inch-brick-supplier-in-pcmc",
  },
  {
    name: "6 Inch Red Brick Size Supplier in PCMC",
    path: "/6-inch-red-brick-size-supplier-in-pcmc",
  },
  {
    name: "Fly Ash Bricks Suppliers in PCMC",
    path: "/fly-ash-bricks-suppliers-in-pcmc",
  },
  {
    name: "Clay Bricks Suppliers in PCMC",
    path: "/clay-bricks-suppliers-in-pcmc",
  },
  {
    name: "Paver Block Suppliers in PCMC",
    path: "/paver-block-suppliers-in-pcmc",
  },
  {
    name: "Red Clay Brick Suppliers in PCMC",
    path: "/red-clay-brick-suppliers-in-pcmc",
  },
  {
    name: "Siporex Block Suppliers in PCMC",
    path: "/siporex-block-suppliers-in-pcmc",
  },
  {
    name: "AAC Blocks Suppliers in PCMC",
    path: "/aac-blocks-suppliers-in-pcmc",
  },
  {
    name: "Cement Bricks Supplier in PCMC",
    path: "/cement-bricks-supplier-in-pcmc",
  },
  {
    name: "Pimpri Chinchwad Bricks Suppliers",
    path: "/pimpri-chinchwad-bricks-suppliers",
  },
  {
    name: "Brick Suppliers for Building Construction",
    path: "/brick-suppliers-for-building-construction",
  },
  {
    name: "Brick Suppliers Near Me",
    path: "/brick-suppliers-near-me",
  },
    ],
  },
];

const categories = ["All Services", "Brick Types & Blocks", "Prices & Rates", "Pune & District", "PCMC Areas", "Bulk & Supply"];
const allLinks = footerMenus.reduce((links, menu) => links.concat(menu.links), []);
const matchesCategory = (name, category, index) => {
  const n = name.toLowerCase();
  const price = /price|rate|cost|cheapest|affordable/.test(n);
  const type = /fly ash|clay|cement|aac|clc|siporex|concrete|hollow|solid|lightweight|wire cut|fire bricks|paver|paving|red brick|eco friendly|inch/.test(n);
  const bulk = /bulk|wholesale|delivery|builders|construction projects|buy bricks|distributor|building material/.test(n);
  const pcmc = /pcmc|pimpri|chinchwad|talawade|bhosari|moshi|wakad|ravet|punawale|charholi|pimple|chikhali/.test(n) || (index >= PCMC_START && !type && !bulk && !price);
  switch(category) {
    case "Brick Types & Blocks": return type;
    case "Prices & Rates": return price;
    case "Bulk & Supply": return bulk;
    case "PCMC Areas": return pcmc;
    case "Pune & District": return !pcmc && !price && !type && !bulk;
    default: return true;
  }
};
const PCMC_START = footerMenus[0].links.length + footerMenus[1].links.length;
const FooterIcon = ({name}) => {
 const paths = {
phone: <path d="M5 3h4l2 5-3 2c2 4 3 5 7 7l2-3 5 2v4c0 2-3 2-5 1C9 19 5 15 3 7 2 5 3 3 5 3Z"/>, chat: <><path d="M4 19l1-4a9 9 0 1 1 4 4l-5 1Z"/><path d="m8 7 2 3-1 1 4 4 1-1 3 2"/></>, mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></>, pin: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></>, globe: <><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></>, truck: <><path d="M2 5h12v12H2zM14 9h4l4 5v3h-8"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></>,
 brick: <><rect x="2" y="4" width="20" height="16" rx="1"/><path d="M2 9h20M2 15h20M8 4v5M16 4v5M12 9v6M8 15v5M16 15v5"/></>,
 search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
 arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
 plus: <><circle cx="12" cy="12" r="9"/><path d="M8 12h8m-4-4v8"/></>,
 down: <path d="m6 9 6 6 6-6"/>,
 up: <path d="m6 15 6-6 6 6"/>
 };
 return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.brick}</svg>;
};
const KeywordDirectory = () => {
 const [query,setQuery] = React.useState("");
 const [category,setCategory] = React.useState("All Services");
 const [limit,setLimit] = React.useState(8);
 const filtered = allLinks.filter((link,index) => matchesCategory(link.name,category,index) && `${link.name} ${link.path}`.toLowerCase().includes(query.trim().toLowerCase()));
 return <section className="pbs-directory" aria-label="Brick products and supply locations">
  <div className="pbs-footer-container">
   <div className="pbs-dir-header"><div><span className="pbs-dir-eyebrow">EXPLORE OUR PRODUCTS & SUPPLY NETWORK</span><h2>Popular Brick Products &amp; Supply Locations</h2><p>Find bricks, blocks, material prices and suppliers across Pune and Pimpri Chinchwad.</p></div>
   <label className="pbs-dir-search"><FooterIcon name="search"/><input type="search" aria-label="Search brick products or locations" placeholder="Search bricks or locations" value={query} onChange={e=>{setQuery(e.target.value);setLimit(8);}}/></label></div>
   <div className="pbs-dir-tabs" aria-label="Filter brick products and locations">{categories.map(item=><button type="button" key={item} aria-pressed={category===item} className={category===item?"active":""} onClick={()=>{setCategory(item);setLimit(8);}}>{item}</button>)}</div>
   <p className="pbs-dir-count" aria-live="polite">Showing {Math.min(limit,filtered.length)} of {filtered.length} matching links • {allLinks.length} total links available</p>
   <div className="pbs-dir-grid">{filtered.slice(0, limit).map((link,index)=><div className="col-12 col-md-3 pbs-dir-cell" key={`${link.path}-${index}`}><a className="pbs-dir-card" href={link.path}><span className="pbs-dir-icon"><FooterIcon name="brick"/></span><span className="pbs-dir-name">{link.name}</span><span className="pbs-dir-arrow"><FooterIcon name="arrow"/></span></a></div>)}</div>
   {!filtered.length && <p className="pbs-dir-empty">No matching links. Try another keyword or category.</p>}
   <div className="pbs-dir-actions">{limit<filtered.length && <><button type="button" onClick={()=>setLimit(n=>n+8)}><FooterIcon name="plus"/> Show More Products</button><button type="button" className="outline" onClick={()=>setLimit(filtered.length)}>View All <FooterIcon name="down"/></button></>}{limit>8 && <button type="button" className="outline" onClick={()=>setLimit(8)}>Show Less <FooterIcon name="up"/></button>}</div>
  </div>
 </section>;
};

/* =========================================
   FOOTER COMPONENT
========================================= */

const Footer = () => {
  const whatsappLink = `https://wa.me/${
    CONTACT.whatsapp
  }?text=${encodeURIComponent(
    "Hello Pune Brick Supplier, I am interested in purchasing bricks and construction materials. Please share product details, availability and quotation."
  )}`;

  const mapLink =
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(CONTACT.location);

  return (
    <footer className="pbs-footer pbs-footer-responsive">
      <KeywordDirectory />

      {/* =====================================
          TOP ENQUIRY STRIP
      ===================================== */}

      <div className="pbs-footer-enquiry">
        <div className="pbs-footer-container">

          <div className="pbs-footer-enquiry-layout">

            <div className="pbs-footer-enquiry-content">

              <div className="pbs-footer-enquiry-icon">
                <FooterIcon name="brick"/>
              </div>

              <div>
                <span>
                  STRONGER BUILDS. BRIGHTER TOMORROW.
                </span>

                <h2>
                  Building Something Great?
                </h2>

                <p>
                  Connect with us for bricks, blocks,
                  construction materials and bulk quotations.
                </p>
              </div>

            </div>

            <div className="pbs-footer-enquiry-buttons">

              <a
                href={CONTACT.phoneLink}
                className="pbs-footer-call-btn"
              >
                <FooterIcon name="phone"/>
                Call Now
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="pbs-footer-whatsapp-btn"
              >
                <FooterIcon name="chat"/>
                Get Quotation
              </a>

            </div>

          </div>

        </div>
      </div>

      {/* =====================================
          MAIN FOOTER
      ===================================== */}

      <div className="pbs-footer-main">

        <div className="pbs-footer-pattern"></div>

        <div className="pbs-footer-container">

          <div className="pbs-footer-grid">

            {/* =================================
                COMPANY INFORMATION
            ================================= */}

            <div className="pbs-footer-company">

              <a
                href="/"
                className="pbs-footer-logo"
                aria-label="Pune Brick Supplier Home"
              >
                <img
                  src="/images/logo.jpg"
                  alt="Pune Brick Supplier Logo"
                  loading="lazy"
                />
              </a>

              <p className="pbs-footer-description">
                Pune Brick Supplier offers a comprehensive
                range of bricks, blocks and construction
                materials for residential, commercial and
                industrial projects across Pune and Pimpri
                Chinchwad. Connect with us for your building
                material requirements and bulk supply enquiries.
              </p>

              <div className="pbs-footer-company-tagline">
                <span></span>
                Stronger Builds, Brighter Tomorrow
              </div>

              {/* PHONE NUMBER */}

              <div className="pbs-footer-contact-item">

                <div className="pbs-footer-contact-icon">
                  <FooterIcon name="phone"/>
                </div>

                <div className="pbs-footer-contact-text">

                  <h6>Call For Enquiry</h6>

                  <a href={CONTACT.phoneLink}>
                    {CONTACT.phone}
                  </a>

                </div>

              </div>

              {/* EMAIL ADDRESS */}

              <div className="pbs-footer-contact-item">

                <div className="pbs-footer-contact-icon">
                  <FooterIcon name="mail"/>
                </div>

                <div className="pbs-footer-contact-text">

                  <h6>Email Us</h6>

                  <a href={`mailto:${CONTACT.email}`}>
                    {CONTACT.email}
                  </a>

                </div>

              </div>

              {/* SERVICE LOCATION */}

              <div className="pbs-footer-contact-item">

                <div className="pbs-footer-contact-icon">
                  <FooterIcon name="pin"/>
                </div>

                <div className="pbs-footer-contact-text">

                  <h6>Our Service Location</h6>

                  <p>{CONTACT.location}</p>

                </div>

              </div>

              {/* WEBSITE */}

              <div className="pbs-footer-contact-item">

                <div className="pbs-footer-contact-icon">
                  <FooterIcon name="globe"/>
                </div>

                <div className="pbs-footer-contact-text">

                  <h6>Our Website</h6>

                  <a
                    href={CONTACT.website}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    www.punebricksupplier.com
                  </a>

                </div>

              </div>

              {/* QUICK CONNECT */}

              <div className="pbs-footer-social-section">

                <h6>Quick Connect</h6>

                <div className="pbs-footer-social">

                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Contact on WhatsApp"
                    title="WhatsApp"
                  >
                    <FooterIcon name="chat"/>
                  </a>

                  <a
                    href={CONTACT.phoneLink}
                    aria-label="Call Pune Brick Supplier"
                    title="Call Now"
                  >
                    <FooterIcon name="phone"/>
                  </a>

                  <a
                    href={`mailto:${CONTACT.email}`}
                    aria-label="Send Email"
                    title="Email"
                  >
                    <FooterIcon name="mail"/>
                  </a>

                  <a
                    href={mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View Service Area"
                    title="Service Area"
                  >
                    <FooterIcon name="pin"/>
                  </a>

                  <a
                    href={CONTACT.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit Website"
                    title="Website"
                  >
                    <FooterIcon name="globe"/>
                  </a>

                </div>

              </div>

            </div>

            {/* =================================
                FOOTER MENU COLUMNS
            ================================= */}

            



          </div>

          {/* =====================================
              SERVICE HIGHLIGHTS
          ===================================== */}

          <div className="pbs-footer-highlights">

            <div className="pbs-footer-highlight-item">

              <div className="pbs-footer-highlight-icon">
                <FooterIcon name="brick"/>
              </div>

              <div>
                <h5>Construction Materials</h5>
                <p>Wide Range of Bricks & Blocks</p>
              </div>

            </div>

            <div className="pbs-footer-highlight-item">

              <div className="pbs-footer-highlight-icon">
                <FooterIcon name="brick"/>
              </div>

              <div>
                <h5>Bulk Order Enquiries</h5>
                <p>For Builders & Contractors</p>
              </div>

            </div>

            <div className="pbs-footer-highlight-item">

              <div className="pbs-footer-highlight-icon">
                <FooterIcon name="truck"/>
              </div>

              <div>
                <h5>Material Supply</h5>
                <p>Pune & Pimpri Chinchwad</p>
              </div>

            </div>

            <div className="pbs-footer-highlight-item">

              <div className="pbs-footer-highlight-icon">
                <FooterIcon name="phone"/>
              </div>

              <div>
                <h5>Customer Assistance</h5>
                <p>Product & Quotation Enquiries</p>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* =====================================
          DECORATIVE BRICK BORDER
      ===================================== */}

      <div
        className="pbs-footer-brick-border"
        aria-hidden="true"
      >
        {Array.from({ length: 24 }, (_, index) => (
          <span key={index}></span>
        ))}
      </div>

      {/* =====================================
          COPYRIGHT SECTION
      ===================================== */}

      <div className="pbs-footer-bottom">

        <div className="pbs-footer-container">

          <div className="pbs-footer-bottom-layout">

            <p className="pbs-footer-copyright">
              All Rights Reserved &copy;{" "}
              {new Date().getFullYear()}{" "}
              <a href="/">
                Pune Brick Supplier
              </a>
            </p>

            <div className="pbs-footer-credits">

              <span>
                Developed By{" "}
                <a
                  href="https://www.dexterintelligence.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Dexter Intelligence
                </a>
              </span>

              <span className="pbs-footer-separator">
                |
              </span>

              <span>
                Hosted By{" "}
                <a
                  href="https://www.urvahosting.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Urva Hosting
                </a>
              </span>

            </div>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;