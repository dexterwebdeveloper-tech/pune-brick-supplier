
import './App.css';
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import "@fortawesome/fontawesome-free/css/all.min.css";
import Header from './components/Header';
import HeroSection from './components/HeroSlider';
import Footer from './components/Footer';
import AboutBanner from './pages/AboutBanner';
import Contact from './components/ContactInfo';
import Career from './components/Career';
import Brickssuppliersinpune from './pages/Bricks Suppliers in Pune';
import ScrollToTop from './components/ScrollToTop';
import Brickmanufacturedinpune from './pages/Brick Manufacturers in Pune';
import Brickdealerinpune from './pages/Brick Dealers in Pune';
import Brickinpune from './pages/Bricks in Pune';
import Bestbricksupplierinpune from './pages/Best Bricks Suppliers in Pune';
import Brickmanufacturedandsupplierinpune from './pages/Bricks Manufacturers and Suppliers in Pune';
import Wholesalebricksupplierinpune from './pages/Wholesale Bricks Suppliers in Pune';
import Constructionbricksupplierinpune from './pages/Construction Bricks Suppliers in Pune';
import Buildingbricksupplierinpune from './pages/Building Bricks Suppliers in Pune';
import Bricksuppliernearmepune from './pages/Brick Suppliers Near Me Pune';
import Brickdealernearmepune from './pages/Bricks Dealers Near Me Pune';
import Brickfactoryinpune from './pages/Bricks Factory in Pune';
import BricksDistributorInPune from './pages/Bricks Distributor in Pune';
import AffordableBricksSuppliersInPune from './pages/Affordable Bricks Suppliers in Pune';
import TopBrickManufacturersInPune from './pages/Top Brick Manufacturers in Pune';
import Redbrickpriceinpune from './pages/Red Bricks Price in Pune';
import Sixinnchredbrickpriceinpune from './pages/6 Inch Red Brick Price in Pune';
import Redbrickpricepune from './pages/Red Brick Price Pune';
import Redbrickssuppliersinpune from './pages/Red Bricks Suppliers in Pune';
import FlyAshBricksManufacturersInPune from './pages/Fly Ash Bricks Manufacturers in Pune';
import Claybricksuppliersinpune from './pages/Clay Bricks Suppliers in Pune';
import Cementbrickmanufacturersinpune from './pages/Cement Bricks Manufacturers in Pune';
import AACBlocksSuppliersInPune from './pages/AAC Blocks Suppliers in Pune';
import Concretebricksuppliresinpune from './pages/Concrete Bricks Suppliers in Pune';
import Hollowbricksuppliersinpune from './pages/Hollow Bricks Suppliers in Pune';
import Soldbrickmanufacsturersinpune from './pages/Solid Bricks Manufacturers in Pune';
import LightweightBricksSuppliersInPune from './pages/Lightweight Bricks Suppliers in Pune';
import EcoFriendlyBricksManufacturersInPune from './pages/Eco Friendly Bricks Manufacturers in Pune';
import WireCutBricksSuppliersInPune from './pages/Wire Cut Bricks Suppliers in Pune';
import Firebrickdealerinpune from './pages/Fire Bricks Dealers in Pune';
import Clcblocksupplierinpune from './pages/CLC Blocks Suppliers in Pune';
import Concreteblockmanufactures from './pages/Concrete Blocks Manufacturers in Pune';
import BricksPriceInPune from './pages/Bricks Price in Pune';
import FlyAshBricksPriceInPune from './pages/Fly Ash Bricks Price in Pune';
import Cementbrickpriceinpune from './pages/Cement Bricks Price in Pune';
import AACBlocksPriceInPune from './pages/AAC Blocks Price in Pune';
import Brickrateinpunetoday from './pages/Bricks Rate in Pune Today';
import OneThousandBricksPriceInPune from './pages/1000 Bricks Price in Pune';
import Constructionbrickspriceinpune from './pages/Construction Bricks Price in Pune';
import Brickwholesalepriceinpune from './pages/Bricks Wholesale Price in Pune';
import Lowcostbrickssuppliersinpune from './pages/Low Cost Bricks Suppliers in Pune';
import Cheapestbrickssuppliersinpune from './pages/Cheapest Bricks Suppliers in Pune';
import BricksPerPiecePriceInPune from './pages/Bricks Per Piece Price in Pune';
import Bulkbricksupplierinpune from './pages/Bulk Bricks Suppliers in Pune';
import Buybrickonlineinpune from './pages/Buy Bricks Online in Pune';
import Bricksupplierinpimprichichwad from './pages/Bricks Suppliers in Pimpri Chinchwad';
import BricksManufacturersInPCMC from './pages/Bricks Manufacturers in PCMC';
import Bricksupplierinchakan from './pages/Bricks Suppliers in Chakan';
import BricksSuppliersInMoshi from './pages/Bricks Suppliers in Moshi';
import Brickssupplierinbhosari from './pages/Bricks Suppliers in Bhosari';
import BricksSuppliersInTalegaonDabhade from './pages/Bricks Suppliers in Talegaon Dabhade';
import Bricksupplierincharholi from './pages/Bricks Suppliers in Charholi';
import BricksSuppliersInAlandi from './pages/Bricks Suppliers in Alandi';
import Bricksuppllierinwagholi from './pages/Bricks Suppliers in Wagholi';
import Bricksupplierinkharadi from './pages/Bricks Suppliers in Kharadi';
import Bricksupplierinhadapsar from './pages/Bricks Suppliers in Hadapsar';
import Bricksupplierinhinjewadi from './pages/Bricks Suppliers in Hinjawadi';
import Bricksupplierinwakad from './pages/Bricks Suppliers in Wakad';
import BricksSuppliersInRavet from './pages/Bricks Suppliers in Ravet';
import Brickssupplierainpunawale from './pages/Bricks Suppliers in Punawale';
import Brickssupplierinbaner from './pages/Bricks Suppliers in Baner';
import BricksSuppliersInBavdhan from './pages/Bricks Suppliers in Bavdhan';
import Brickssupplierinpirangut from './pages/Bricks Suppliers in Pirangut';
import Brickssupplierinurlikanchan from './pages/Bricks Suppliers in Uruli Kanchan';
import Bricksupplierinranjangaon from './pages/Bricks Suppliers in Ranjangaon';
import Brickkssupplierinshikrapur from './pages/Bricks Suppliers in Shikrapur';
import BricksSuppliersInShirur from './pages/Bricks Suppliers in Shirur';
import Bricksuppliesinlonikand from './pages/Bricks Suppliers in Lonikand';
import Bricksmanufacturersinmarkal from './pages/Bricks Manufacturers in Markal';
import Bricksupplierinkhedshivapur from './pages/Bricks Suppliers in Khed Shivapur';
import Brickhomedeliveryinpune from './pages/Bricks Home Delivery in Pune';
import BricksSuppliersForBuildersInPune from './pages/Bricks Suppliers for Builders in Pune';
import BricksSuppliersForConstructionProjectsInPune from './pages/Bricks Suppliers for Construction Projects in Pune';
import BuildingMaterialSuppliersInPune from './pages/Building Material Suppliers in Pune';
import BricksSuppliersNearMePCMC from './pages/Bricks Suppliers Near Me PCMC';
import CementBricksSuppliersInPune from './pages/Cement Bricks Suppliers in Pune';
import BricksSuppliersInMulshi from './pages/Bricks Suppliers in Mulshi';
import BricksSuppliersInMaval from './pages/Bricks Suppliers in Maval';
import BricksSuppliersInkhed from './pages/Bricks Suppliers in Khed';
import Bricksupplierinjunnar from './pages/Bricks Suppliers in Junnar';
import Bricksupplierinambegaon from './pages/Bricks Suppliers in Ambegaon';
import BricksSuppliersInPurandar from './pages/Bricks Suppliers in Purandar';
import BricksSuppliersindaund from './pages/Bricks Suppliers in Daund';
import Briccksupplierinbhor from './pages/Bricks Suppliers in Bhor';
import Brickssupplierinvelhe from './pages/Bricks Suppliers in Velhe (Rajgad)';
import Bricksupplierinbaramati from './pages/Bricks Suppliers in Baramati';
import Bricksupplierinindapur from './pages/Bricks Suppliers in Indapur';
import Bricksupplierinkothrud from './pages/Bricks Suppliers in Kothrud';
import Bricksuppliersinshivajinagar from './pages/Bricks Suppliers in Shivajinagar';
import Bricksupplierinswargate from './pages/Bricks Suppliers in Swargate';
import Brickssupplierinbibwewadi from './pages/Bricks Suppliers in Bibwewadi';
import Brickssupplierinkatraj from './pages/Bricks Suppliers in Katraj';
import Bricksspulliersindhankawadi from './pages/Bricks Suppliers in Dhankawadi';
import Bricksupplierinkondhwa from './pages/Bricks Suppliers in Kondhwa';
import Brickssupplierinlonikalbhor from './pages/Bricks Suppliers in Loni Kalbhor';
import Bricksupplierintheur from './pages/Bricks Suppliers in Theur';
import Brickssupplierinmanjari from './pages/Bricks Suppliers in Manjari';
import Bricksupplierinfursungi from './pages/Bricks Suppliers in Fursungi';
import Bricksupplierinkhadakwasla from './pages/Bricks Suppliers in Khadakwasla';
import Bricksupplierinkhadki from './pages/Bricks Suppliers in Khadki';
import Bricksupplierinpuad from './pages/Bricks Suppliers in Paud';
import Bricksupplierinmarunji from './pages/Bricks Suppliers in Marunji';
import Bricksupplierinmaan from './pages/Bricks Suppliers in Maan';
import Bricksupplierinbhuhaon from './pages/Bricks Suppliers in Bhugaon';
import Bricksupplierinbhukum from './pages/Bricks Suppliers in Bhukum';
import Brickssupplierinlavale from './pages/Bricks Suppliers in Lavale';
import Bricksupplieringhotawale from './pages/Bricks Suppliers in Ghotawade';
import Bricksupplierinlonavala from './pages/Bricks Suppliers in Lonavala';
import Bricksupplierinkamshetu from './pages/Bricks Suppliers in Kamshet';
import Bricksupplierinvadgaonmaval from './pages/Bricks Suppliers in Vadgaon Maval';
import Bricksupplierinsomatane from './pages/Bricks Suppliers in Somatane';
import Bricksupplierinkanhe from './pages/Bricks Suppliers in Kanhe';
import Brickssupplierintakwe from './pages/Bricks Suppliers in Takwe Budruk';
import Bricksupplierinrajgurunagara from './pages/Bricks Suppliers in Rajgurunagar';
import Bricksupplierinmarkael from './pages/Bricks Suppliers in Markal';
import Bricksupplierinkuruli from './pages/Bricks Suppliers in Kuruli';
import Bricksupplierinmahalunge from './pages/Bricks Suppliers in Mahalunge Ingale';
import Bricksupplierinkharabwadi from './pages/Bricks Suppliers in Kharabwadi';
import Bricksupplierinshikrapurroad from './pages/Bricks Suppliers in Shikrapur Road Chakan';
import Bricksupplierinnarayangaon from './pages/Bricks Suppliers in Narayangaon';
import Bricksupplierinotur from './pages/Bricks Suppliers in Otur';
import Bricksupplierinalephata from './pages/Bricks Suppliers in Alephata';
import Bricksupplierinalandiroad from './pages/Bricks Suppliers in Alandi Road Narayangaon';
import Bricksupplierinbelhe from './pages/Bricks Suppliers in Belhe';
import Bricksupplierinmanchar from './pages/Bricks Suppliers in Manchar';
import Brickssupplieringhodegaon from './pages/Bricks Suppliers in Ghodegaon';
import Bricksupplierinpeth from './pages/Bricks Suppliers in Peth';
import Bricksupplierinkalamb from './pages/Bricks Suppliers in Kalamb';
import Bricksupplierinawsari from './pages/Bricks Suppliers in Awasari';
import Bricksupplierinlandewadi from './pages/Bricks Suppliers in Landewadi';
import Bricksupplierinranjanggaomidc from './pages/Bricks Suppliers in Ranjangaon MIDC';
import Bricksupplierinkaregaon from './pages/Bricks Suppliers in Karegaon';
import Brickssupplierinsansawadi from './pages/Bricks Suppliers in Sanaswadi';
import Bricksupplierintalegaondhamdhree from './pages/Bricks Suppliers in Talegaon Dhamdhere';
import Bricksupplierinnhavre from './pages/Bricks Suppliers in Nhavare';
import Bricksupplierinpabal from './pages/Bricks Suppliers in Pabal';
import Bricksupplierkoregaonbhima from './pages/Bricks Suppliers in Koregaon Bhima';
import Bricksupplierinyavat from './pages/Bricks Suppliers in Yavat';
import Bricksupplierinkedgaon from './pages/Bricks Suppliers in Kedgaon';
import Bricksupplierinchaufula from './pages/Bricks Suppliers in Chaufula';
import Bricksupplierinpatas from './pages/Bricks Suppliers in Patas';
import Bricksupplierinkurkumbhmidc from './pages/Bricks Suppliers in Kurkumbh MIDC';
import Bricksupplierinrahu from './pages/Bricks Suppliers in Rahu';
import Bricksupplierinvarvand from './pages/Bricks Suppliers in Varvand';
import Brisksupplierinbhigwan from './pages/Brics Suppliers in Bhigwan Road Daund';
import Bricksupplierinsaswad from './pages/Bricks Suppliers in Saswad';
import Bricksupplierinjejuri from './pages/Bricks Suppliers in Jejuri';
import Bricksupplierindive from './pages/Bricks Suppliers in Dive';
import Bricksupplierinnira from './pages/Bricks Suppliers in Nira';
import Brickseuuplierinwalhe from './pages/Bricks Suppliers in Walhe';
import Bricksupplierinparinche from './pages/Bricks Suppliers in Parinche';
import Redaacflyashcementbricksupplyy from './pages/Red-AAC-Fly Ash-Cement Brick Supply in Pune';
import Redaacflyashcementbricksupplyinpimpri from './pages/Red-AAC-Fly Ash-Cement Brick Supply in Pimpri-Chinchwad';
import Brickmanufacturesinpimpri from './pages/Brick Manufacturers in Pimpri Chinchwad';
import Brickdealersinpimprichichwad from './pages/Brick Dealers in Pimpri Chinchwad';
import Bestbricksupplierinpimprichichwad from './pages/Best Bricks Suppliers in Pimpri Chinchwad';
import Brickinpimprichichwadd from './pages/Bricks in Pimpri Chinchwad';
import Brickmanufacturesandsupplierinpimprichichwad from './pages/Bricks Manufacturers and Suppliers in Pimpri Chinchwad';
import Wholesalebricksupplierinpimprichichwad from './pages/Wholesale Bricks Suppliers in Pimpri Chinchwad';
import Constructionbricksupplierinpimprichichwad from './pages/Construction Bricks Suppliers in Pimpri Chinchwad';
import Buildingbrickssupplierinpimpri from './pages/Building Bricks Suppliers in Pimpri Chinchwad';
import Bricksuppliernearmepimpri from './pages/Bricks Suppliers Near Me Pimpri Chinchwad';
import Bricksfactoryinpimpri from './pages/Brick Factory in Pimpri Chinchwad';
import Bricksupplierinchichwad from './pages/Bricks Suppliers in Chinchwad';
import Bricksupplierinchikhali from './pages/Bricks Suppliers in Chikhali';
import Bricksupplierinthawade from './pages/Bricks Suppliers in Tathawade';
import Bricksuppliersinkiwale from './pages/Bricks Suppliers in Kiwale';
import Bricksuppliersinnigdi from './pages/Bricks Suppliers in Nigdi';
import Bricksupplirsinakurdi from './pages/Bricks Suppliers in Akurdi';
import Bricksuppliersinpradikaran from './pages/Bricks Suppliers in Pradhikaran';
import Brickssuppliersinpimple from './pages/Bricks Suppliers in Pimple Saudagar';
import Bricksupplierinpimplesaugar from './pages/Bricks Suppliers in Pimple Gurav';
import Bricksuppliersinpimplenilakh from './pages/Bricks Suppliers in Pimple Nilakh';
import Bricksuppliersinrahatani from './pages/Bricks Suppliers in Rahatani';
import Bricksupplierinkalewadi from './pages/Bricks Suppliers in Kalewadi';
import Bricksupplierintheagaon from './pages/Bricks Suppliers in Thergaon';
import Bricksupplierindighi from './pages/Bricks Suppliers in Dighi';
import Bricksupplierincharholibadruk from './pages/Bricks Suppliers in Charholi Budruk';
import Bricksupplierinbhopkhel from './pages/Bricks Suppliers in Bopkhel';
import Bricksuppliersinkasarwadi from './pages/Bricks Suppliers in Kasarwadi';
import Bricksupplierinphugewadi from './pages/Bricks Suppliers in Phugewadi';
import Bricksupplierindapolipune from './pages/Bricks Suppliers in Dapodi Pune';
import Bricksupplierinsanghvi from './pages/Bricks Suppliers in Sangvi';
import Bricksuppliesrinnewsanghvi from './pages/Bricks Suppliers in New Sangvi';
import Bricksupplierinoldsangvi from './pages/Bricks Suppliers in Old Sangvi';
import Bricksuppplierintalawade from './pages/Bricks Suppliers in Talawade';
import Bricksupplierinmumurdi from './pages/Bricks Suppliers in Mamurdi';
import Bricksupplierinjadhawadi from './pages/Bricks Suppliers in Jadhavwadi';
import Bricksupplierinindrayani from './pages/Bricks Suppliers in Indrayani Nagar';
import Bricksupplierinsanttukaram from './pages/Bricks Suppliers in Sant Tukaram Nagar';
import Bricksuppliresinnehrunagar from './pages/Bricks Suppliers in Nehrunagar';
import Bricksupplierinyamunanagar from './pages/Bricks Suppliers in Yamunanagar';
import Bricksuppliersinmorewadi from './pages/Bricks Suppliers in Morewadi';
import Bricksupplierinchichwadgaon from './pages/Bricks Suppliers in Chinchwadgaon';
import Bricksuppliersinpimprichichwad from './pages/Bricks Suppliers in Pimpri Gaon';
import Bricksupplierinpimprichichwadcolony from './pages/Bricks Suppliers in Pimpri Colony';
import Bricksupplierinkeshavnagarchichwad from './pages/Bricks Suppliers in Keshav Nagar Chinchwad';
import Bricksupplierinwalhekarwadi from './pages/Bricks Suppliers in Walhekarwadi';
import Bricksuppliersinganeshnagarbhosari from './pages/Bricks Suppliers in Ganesh Nagar Bhosari';
import Bricksupplierinlandewadibhosari from './pages/Bricks Suppliers in Landewadi Bhosari';
import Bricksupplierinwadmukhwadi from './pages/Bricks Suppliers in Wadmukhwadi';
import Bricksupplierinchikhalipatil from './pages/Bricks Suppliers in Chikhali Patil Nagar';
import Bricksupplierinkudalwadi from './pages/Bricks Suppliers in Kudalwadi';
import Bricksuplierintriveninagar from './pages/Bricks Suppliers in Triveni Nagar';
import Bricksupplierinchichwadmidc from './pages/Bricks Suppliers in Chinchwad MIDC';
import Bricksupplierinbhosarimidc from './pages/Bricks Suppliers in Bhosari MIDC';
import Bricksupplierintalawademidc from './pages/Bricks Suppliers in Talawade MIDC';
import Bricksupplierinspineroad from './pages/Bricks Suppliers in Spine Road';
import Bricksupplierindangechown from './pages/Bricks Suppliers in Dange Chowk';
import Bricksupplierinnashikphata from './pages/Bricks Suppliers in Nashik Phata';
import Bricksupplierinbhaktishaktinigdi from './pages/Bricks Suppliers in Bhakti Shakti Nigdi';
import Bricksupplierinvallabh from './pages/Bricks Suppliers in Vallabh Nagar';
import Bricksuppliesindehuroad from './pages/Bricks Suppliers in Dehu Road';
import Bricksupplierinsomatanephata from './pages/Bricks Suppliers in Somatane Phata';
import Bricksupplierinmahalungee from './pages/Bricks Suppliers in Mahalunge';
import Bricksupplierinchibali from './pages/Bricks Suppliers in Chimbali';
import Flyashbricksupplierintalawade from './pages/Fly Ash Bricks Suppliers in Talawade MIDC';
import Claybricksuppliersintalawade from './pages/Clay Bricks Suppliers in Talawade MIDC';
import Pavingblockssupplierintalawade from './pages/Paving Blocks Suppliers in Talawade MIDC';
import Redclaybricksupplierintalawade from './pages/Red Clay Bricks Suppliers in Talawade MIDC';
import Siporexblocksupplierintalawade from './pages/Siporex Blocks Suppliers in Talawade MIDC';
import AACblocksupplierintalawademidc from './pages/AAC Blocks Suppliers in Talawade MIDC';
import Cementbricksupplierintalawade from './pages/Cement Bricks Suppliers in Talawade MIDC';
import Redbrick9inchbrickinpune from './pages/Red Bricks 9 Inch Brick in Pune';
import Sixinchredbricksizeininchsupplierinpune from './pages/6 Inch Red Brick Size in Inches Supplier in Pune';
import Fourinchbricksupplierinpune from './pages/4 Inch Brick Supplier in Pune';
import Flyashbricksupplierinpune from './pages/Fly Ash Bricks Suppliers in Pune';
import Paverblocksupplierinpune from './pages/Paver Block Suppliers in Pune';
import Redclaybricksupplierinpune from './pages/Red Clay Brick Suppliers in Pune';
import Siporexblocksupplierinpune from './pages/Siporex Block Suppliers in Pune';
import Cementblicksupplierinpune from './pages/Cement Bricks Supplier in Pune';
import Redbricknineinchbricksupplierinpcmc from './pages/Red Bricks 9 Inch Brick Supplier in PCMC';
import Sixinchredbricksizesupplierinpcmc from './pages/6 Inch Red Brick Size Supplier in PCMC';
import Flyashbricksupplierinpcmc from './pages/Fly Ash Bricks Suppliers in PCMC';
import Claybricksupplierinpcmc from './pages/Clay Bricks Suppliers in PCMC';
import Paverblocksupplierinpcmc from './pages/Paver Block Suppliers in PCMC';
import Redclaybricksuppliersinpcmc from './pages/Red Clay Brick Suppliers in PCMC';
import Siporexblockinpcmc from './pages/Siporex Block Suppliers in PCMC';
import AACblocksupplierinpcmc from './pages/AAC Blocks Suppliers in PCMC';
import Cementbricksupplierinpcmc from './pages/Cement Bricks Supplier in PCMC';
import Pimprichichwadbricksupplier from './pages/Pimpri Chinchwad Bricks Suppliers';
import Bricksupplierforbuildingconstruction from './pages/Brick Suppliers for Building Construction';
import Bricksupplirenearme from './pages/Brick Suppliers Near Me';
import Gallery from './pages/Gallery';
import Products from './pages/Products.js';
import QualityAssurance from './pages/QualityAssurance.js';
import Services from './pages/Services.js';
import ContactButtons from './components/ContactButtons.js';

function App() {
  return (
    <Router>
      <ContactButtons />
      <ScrollToTop />
<Header />
      <Routes>
        <Route path="/" element={<HeroSection />} />
        <Route path="/about-us" element={<AboutBanner />} />
        <Route path="/contact-us" element={<Contact />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/Product" element={<Products />} />
        <Route path="/quality-assurance" element={<QualityAssurance />} />
        <Route path="/services" element={<Services />} />
        <Route path="/career" element={<Career />} />
        <Route path="/bricks-suppliers-in-pune" element={<Brickssuppliersinpune />} />
<Route path="/brick-manufacturers-in-pune" element={<Brickmanufacturedinpune />} />
<Route path="/brick-dealers-in-pune" element={<Brickdealerinpune />} />
<Route path="/bricks-in-pune" element={<Brickinpune />} />
<Route path="/best-bricks-suppliers-in-pune" element={<Bestbricksupplierinpune />} />
<Route path="/bricks-manufacturers-and-suppliers-in-pune" element={<Brickmanufacturedandsupplierinpune />} />
<Route path="/wholesale-bricks-suppliers-in-pune" element={<Wholesalebricksupplierinpune />} />
<Route path="/construction-bricks-suppliers-in-pune" element={<Constructionbricksupplierinpune />} />
<Route path="/building-bricks-suppliers-in-pune" element={<Buildingbricksupplierinpune />} />
<Route path="/brick-suppliers-near-me-pune" element={<Bricksuppliernearmepune />} />
<Route path="/bricks-dealers-near-me-pune" element={<Brickdealernearmepune />} />
<Route path="/bricks-factory-in-pune" element={<Brickfactoryinpune />} />
<Route path="/bricks-distributor-in-pune" element={<BricksDistributorInPune />} />
<Route path="/affordable-bricks-suppliers-in-pune" element={<AffordableBricksSuppliersInPune />} />
<Route path="/top-brick-manufacturers-in-pune" element={<TopBrickManufacturersInPune />} />
<Route path="/red-bricks-price-in-pune" element={<Redbrickpriceinpune />} />
<Route path="/6-inch-red-brick-price-in-pune" element={<Sixinnchredbrickpriceinpune />} />
<Route path="/red-brick-price-pune" element={<Redbrickpricepune />} />
<Route path="/red-bricks-suppliers-in-pune" element={<Redbrickssuppliersinpune />} />
<Route path="/fly-ash-bricks-manufacturers-in-pune" element={<FlyAshBricksManufacturersInPune />} />
<Route path="/clay-bricks-suppliers-in-pune" element={<Claybricksuppliersinpune />} />
<Route path="/cement-bricks-manufacturers-in-pune" element={<Cementbrickmanufacturersinpune />} />
<Route path="/aac-blocks-suppliers-in-pune" element={<AACBlocksSuppliersInPune />} />
<Route path="/concrete-bricks-suppliers-in-pune" element={<Concretebricksuppliresinpune />} />
<Route path="/hollow-bricks-suppliers-in-pune" element={<Hollowbricksuppliersinpune />} />
<Route path="/solid-bricks-manufacturers-in-pune" element={<Soldbrickmanufacsturersinpune />} />
<Route path="/lightweight-bricks-suppliers-in-pune" element={<LightweightBricksSuppliersInPune />} />
<Route path="/eco-friendly-bricks-manufacturers-in-pune" element={<EcoFriendlyBricksManufacturersInPune />} />
<Route path="/wire-cut-bricks-suppliers-in-pune" element={<WireCutBricksSuppliersInPune />} />
<Route path="/fire-bricks-dealers-in-pune" element={<Firebrickdealerinpune />} />
<Route path="/clc-blocks-suppliers-in-pune" element={<Clcblocksupplierinpune />} />
<Route path="/concrete-blocks-manufacturers-in-pune" element={<Concreteblockmanufactures />} />
<Route path="/bricks-price-in-pune" element={<BricksPriceInPune />} />
<Route path="/fly-ash-bricks-price-in-pune" element={<FlyAshBricksPriceInPune />} />
<Route path="/cement-bricks-price-in-pune" element={<Cementbrickpriceinpune />} />
<Route path="/aac-blocks-price-in-pune" element={<AACBlocksPriceInPune />} />
<Route path="/bricks-rate-in-pune-today" element={<Brickrateinpunetoday />} />
<Route path="/1000-bricks-price-in-pune" element={<OneThousandBricksPriceInPune />} />
<Route path="/construction-bricks-price-in-pune" element={<Constructionbrickspriceinpune />} />
<Route path="/bricks-wholesale-price-in-pune" element={<Brickwholesalepriceinpune />} />
<Route path="/low-cost-bricks-suppliers-in-pune" element={<Lowcostbrickssuppliersinpune />} />
<Route path="/cheapest-bricks-suppliers-in-pune" element={<Cheapestbrickssuppliersinpune />} />
<Route path="/bricks-per-piece-price-in-pune" element={<BricksPerPiecePriceInPune />} />
<Route path="/bulk-bricks-suppliers-in-pune" element={<Bulkbricksupplierinpune />} />
<Route path="/buy-bricks-online-in-pune" element={<Buybrickonlineinpune />} />
<Route path="/bricks-suppliers-in-pimpri-chinchwad" element={<Bricksupplierinpimprichichwad />} />
<Route path="/bricks-manufacturers-in-pcmc" element={<BricksManufacturersInPCMC />} />
<Route path="/bricks-suppliers-in-chakan" element={<Bricksupplierinchakan />} />
<Route path="/bricks-suppliers-in-moshi" element={<BricksSuppliersInMoshi />} />
<Route path="/bricks-suppliers-in-bhosari" element={<Brickssupplierinbhosari />} />
<Route path="/bricks-suppliers-in-talegaon-dabhade" element={<BricksSuppliersInTalegaonDabhade />} />
<Route path="/bricks-suppliers-in-charholi" element={<Bricksupplierincharholi />} />
<Route path="/bricks-suppliers-in-alandi" element={<BricksSuppliersInAlandi />} />
<Route path="/bricks-suppliers-in-wagholi" element={<Bricksuppllierinwagholi />} />
<Route path="/bricks-suppliers-in-kharadi" element={<Bricksupplierinkharadi />} />
<Route path="/bricks-suppliers-in-hadapsar" element={<Bricksupplierinhadapsar />} />
<Route path="/bricks-suppliers-in-hinjawadi" element={<Bricksupplierinhinjewadi />} />
<Route path="/bricks-suppliers-in-wakad" element={<Bricksupplierinwakad />} />
<Route path="/bricks-suppliers-in-ravet" element={<BricksSuppliersInRavet />} />
<Route path="/bricks-suppliers-in-punawale" element={<Brickssupplierainpunawale />} />
<Route path="/bricks-suppliers-in-baner" element={<Brickssupplierinbaner />} />
<Route path="/bricks-suppliers-in-bavdhan" element={<BricksSuppliersInBavdhan />} />
<Route path="/bricks-suppliers-in-pirangut" element={<Brickssupplierinpirangut />} />
<Route path="/bricks-suppliers-in-uruli-kanchan" element={<Brickssupplierinurlikanchan />} />
<Route path="/bricks-suppliers-in-ranjangaon" element={<Bricksupplierinranjangaon />} />
<Route path="/bricks-suppliers-in-shirur" element={<BricksSuppliersInShirur />} />
<Route path="/bricks-suppliers-in-shikrapur" element={<Brickkssupplierinshikrapur />} />
<Route path="/bricks-suppliers-in-lonikand" element={<Bricksuppliesinlonikand />} />
<Route path="/bricks-manufacturers-in-markal" element={<Bricksmanufacturersinmarkal />} />
<Route path="/bricks-suppliers-in-khed-shivapur" element={<Bricksupplierinkhedshivapur />} />
<Route path="/bricks-home-delivery-in-pune" element={<Brickhomedeliveryinpune />} />
<Route path="/bricks-suppliers-for-builders-in-pune" element={<BricksSuppliersForBuildersInPune />} />
<Route path="/bricks-suppliers-for-construction-projects-in-pune" element={<BricksSuppliersForConstructionProjectsInPune />} />
<Route path="/building-material-suppliers-in-pune" element={<BuildingMaterialSuppliersInPune />} />
<Route path="/bricks-suppliers-near-me-pcmc" element={<BricksSuppliersNearMePCMC />} />
<Route path="/cement-bricks-suppliers-in-pune" element={<CementBricksSuppliersInPune />} />
<Route path="/bricks-suppliers-in-mulshi" element={<BricksSuppliersInMulshi />} />
<Route path="/bricks-suppliers-in-maval" element={<BricksSuppliersInMaval />} />
<Route path="/bricks-suppliers-in-khed" element={<BricksSuppliersInkhed />} />
<Route path="/bricks-suppliers-in-junnar" element={<Bricksupplierinjunnar />} />
<Route path="/bricks-suppliers-in-ambegaon" element={<Bricksupplierinambegaon />} />
<Route path="/bricks-suppliers-in-purandar" element={<BricksSuppliersInPurandar />} />
<Route path="/bricks-suppliers-in-daund" element={<BricksSuppliersindaund />} />
<Route path="/bricks-suppliers-in-bhor" element={<Briccksupplierinbhor />} />
<Route path="/bricks-suppliers-in-velhe-rajgad" element={<Brickssupplierinvelhe />} />
<Route path="/bricks-suppliers-in-baramati" element={<Bricksupplierinbaramati />} />
<Route path="/bricks-suppliers-in-indapur" element={<Bricksupplierinindapur />} />
<Route path="/bricks-suppliers-in-kothrud" element={<Bricksupplierinkothrud />} />






<Route path="/bricks-suppliers-in-shivajinagar" element={<Bricksuppliersinshivajinagar />} />
<Route path="/bricks-suppliers-in-swargate" element={<Bricksupplierinswargate />} />
<Route path="/bricks-suppliers-in-bibwewadi" element={<Brickssupplierinbibwewadi />} />
<Route path="/bricks-suppliers-in-katraj" element={<Brickssupplierinkatraj />} />
<Route path="/bricks-suppliers-in-dhankawadi" element={<Bricksspulliersindhankawadi />} />
<Route path="/bricks-suppliers-in-kondhwa" element={<Bricksupplierinkondhwa />} />
<Route path="/bricks-suppliers-in-loni-kalbhor" element={<Brickssupplierinlonikalbhor />} />
<Route path="/bricks-suppliers-in-theur" element={<Bricksupplierintheur />} />
<Route path="/bricks-suppliers-in-manjari" element={<Brickssupplierinmanjari />} />
<Route path="/bricks-suppliers-in-fursungi" element={<Bricksupplierinfursungi />} />
<Route path="/bricks-suppliers-in-khadakwasla" element={<Bricksupplierinkhadakwasla />} />
<Route path="/bricks-suppliers-in-khadki" element={<Bricksupplierinkhadki />} />
<Route path="/bricks-suppliers-in-paud" element={<Bricksupplierinpuad />} />
<Route path="/bricks-suppliers-in-marunji" element={<Bricksupplierinmarunji />} />
<Route path="/bricks-suppliers-in-maan" element={<Bricksupplierinmaan />} />
<Route path="/bricks-suppliers-in-bhugaon" element={<Bricksupplierinbhuhaon />} />
<Route path="/bricks-suppliers-in-bhukum" element={<Bricksupplierinbhukum />} />
<Route path="/bricks-suppliers-in-lavale" element={<Brickssupplierinlavale />} />
<Route path="/bricks-suppliers-in-ghotawade" element={<Bricksupplieringhotawale />} />
<Route path="/bricks-suppliers-in-lonavala" element={<Bricksupplierinlonavala />} />
<Route path="/bricks-suppliers-in-kamshet" element={<Bricksupplierinkamshetu />} />
<Route path="/bricks-suppliers-in-vadgaon-maval" element={<Bricksupplierinvadgaonmaval />} />
<Route path="/bricks-suppliers-in-somatane" element={<Bricksupplierinsomatane />} />
<Route path="/bricks-suppliers-in-kanhe" element={<Bricksupplierinkanhe />} />
<Route path="/bricks-suppliers-in-takwe-budruk" element={<Brickssupplierintakwe />} />
<Route path="/bricks-suppliers-in-rajgurunagar" element={<Bricksupplierinrajgurunagara />} />
<Route path="/bricks-suppliers-in-markal" element={<Bricksupplierinmarkael />} />
<Route path="/bricks-suppliers-in-kuruli" element={<Bricksupplierinkuruli />} />
<Route path="/bricks-suppliers-in-mahalunge-ingale" element={<Bricksupplierinmahalunge />} />
<Route path="/bricks-suppliers-in-kharabwadi" element={<Bricksupplierinkharabwadi />} />
<Route path="/bricks-suppliers-in-shikrapur-road-chakan" element={<Bricksupplierinshikrapurroad />} />
<Route path="/bricks-suppliers-in-narayangaon" element={<Bricksupplierinnarayangaon />} />
<Route path="/bricks-suppliers-in-otur" element={<Bricksupplierinotur />} />
<Route path="/bricks-suppliers-in-alephata" element={<Bricksupplierinalephata />} />
<Route path="/bricks-suppliers-in-alandi-road-narayangaon" element={<Bricksupplierinalandiroad />} />
<Route path="/bricks-suppliers-in-belhe" element={<Bricksupplierinbelhe />} />
<Route path="/bricks-suppliers-in-manchar" element={<Bricksupplierinmanchar />} />
<Route path="/bricks-suppliers-in-ghodegaon" element={<Brickssupplieringhodegaon />} />
<Route path="/bricks-suppliers-in-peth" element={<Bricksupplierinpeth />} />
<Route path="/bricks-suppliers-in-kalamb" element={<Bricksupplierinkalamb />} />
<Route path="/bricks-suppliers-in-awasari" element={<Bricksupplierinawsari />} />
<Route path="/bricks-suppliers-in-landewadi" element={<Bricksupplierinlandewadi />} />
<Route path="/bricks-suppliers-in-ranjangaon-midc" element={<Bricksupplierinranjanggaomidc />} />
<Route path="/bricks-suppliers-in-karegaon" element={<Bricksupplierinkaregaon />} />
<Route path="/bricks-suppliers-in-sanaswadi" element={<Brickssupplierinsansawadi />} />
<Route path="/bricks-suppliers-in-talegaon-dhamdhere" element={<Bricksupplierintalegaondhamdhree />} />
<Route path="/bricks-suppliers-in-nhavare" element={<Bricksupplierinnhavre />} />
<Route path="/bricks-suppliers-in-pabal" element={<Bricksupplierinpabal />} />
<Route path="/bricks-suppliers-in-koregaon-bhima" element={<Bricksupplierkoregaonbhima />} />
<Route path="/bricks-suppliers-in-yavat" element={<Bricksupplierinyavat />} />
<Route path="/bricks-suppliers-in-kedgaon" element={<Bricksupplierinkedgaon />} />
<Route path="/bricks-suppliers-in-chaufula" element={<Bricksupplierinchaufula />} />
<Route path="/bricks-suppliers-in-patas" element={<Bricksupplierinpatas />} />
<Route path="/bricks-suppliers-in-kurkumbh-midc" element={<Bricksupplierinkurkumbhmidc />} />
<Route path="/bricks-suppliers-in-rahu" element={<Bricksupplierinrahu />} />
<Route path="/bricks-suppliers-in-varvand" element={<Bricksupplierinvarvand />} />
<Route path="/brics-suppliers-in-bhigwan-road-daund" element={<Brisksupplierinbhigwan />} />
<Route path="/bricks-suppliers-in-saswad" element={<Bricksupplierinsaswad />} />
<Route path="/bricks-suppliers-in-jejuri" element={<Bricksupplierinjejuri />} />
<Route path="/bricks-suppliers-in-dive" element={<Bricksupplierindive />} />
<Route path="/bricks-suppliers-in-nira" element={<Bricksupplierinnira />} />
<Route path="/bricks-suppliers-in-walhe" element={<Brickseuuplierinwalhe />} />
<Route path="/bricks-suppliers-in-parinche" element={<Bricksupplierinparinche />} />
<Route path="/red-aac-fly-ash-cement-brick-supply-in-pune" element={<Redaacflyashcementbricksupplyy />} />
<Route path="/red-aac-fly-ash-cement-brick-supply-in-pimpri-chinchwad" element={<Redaacflyashcementbricksupplyinpimpri />} />
<Route path="/brick-manufacturers-in-pimpri-chinchwad" element={<Brickmanufacturesinpimpri />} />
<Route path="/brick-dealers-in-pimpri-chinchwad" element={<Brickdealersinpimprichichwad />} />
<Route path="/bricks-in-pimpri-chinchwad" element={<Brickinpimprichichwadd />} />
<Route path="/best-bricks-suppliers-in-pimpri-chinchwad" element={<Bestbricksupplierinpimprichichwad />} />
<Route path="/bricks-manufacturers-and-suppliers-in-pimpri-chinchwad" element={<Brickmanufacturesandsupplierinpimprichichwad />} />
<Route path="/wholesale-bricks-suppliers-in-pimpri-chinchwad" element={<Wholesalebricksupplierinpimprichichwad />} />
<Route path="/construction-bricks-suppliers-in-pimpri-chinchwad" element={<Constructionbricksupplierinpimprichichwad />} />
<Route path="/building-bricks-suppliers-in-pimpri-chinchwad" element={<Buildingbrickssupplierinpimpri />} />
<Route path="/bricks-suppliers-near-me-pimpri-chinchwad" element={<Bricksuppliernearmepimpri />} />
<Route path="/brick-factory-in-pimpri-chinchwad" element={<Bricksfactoryinpimpri />} />





<Route path="/bricks-suppliers-in-chinchwad" element={<Bricksupplierinchichwad />} />
<Route path="/bricks-suppliers-in-chikhali" element={<Bricksupplierinchikhali />} />
<Route path="/bricks-suppliers-in-tathawade" element={<Bricksupplierinthawade />} />
<Route path="/bricks-suppliers-in-kiwale" element={<Bricksuppliersinkiwale />} />
<Route path="/bricks-suppliers-in-nigdi" element={<Bricksuppliersinnigdi />} />
<Route path="/bricks-suppliers-in-akurdi" element={<Bricksupplirsinakurdi />} />
<Route path="/bricks-suppliers-in-pradhikaran" element={<Bricksuppliersinpradikaran />} />
<Route path="/bricks-suppliers-in-pimple-saudagar" element={<Brickssuppliersinpimple />} />
<Route path="/bricks-suppliers-in-pimple-gurav" element={<Bricksupplierinpimplesaugar />} />
<Route path="/bricks-suppliers-in-pimple-nilakh" element={<Bricksuppliersinpimplenilakh />} />
<Route path="/bricks-suppliers-in-rahatani" element={<Bricksuppliersinrahatani />} />
<Route path="/bricks-suppliers-in-kalewadi" element={<Bricksupplierinkalewadi />} />
<Route path="/bricks-suppliers-in-thergaon" element={<Bricksupplierintheagaon />} />
<Route path="/bricks-suppliers-in-dighi" element={<Bricksupplierindighi />} />
<Route path="/bricks-suppliers-in-charholi-budruk" element={<Bricksupplierincharholibadruk />} />
<Route path="/bricks-suppliers-in-bopkhel" element={<Bricksupplierinbhopkhel />} />
<Route path="/bricks-suppliers-in-kasarwadi" element={<Bricksuppliersinkasarwadi />} />
<Route path="/bricks-suppliers-in-phugewadi" element={<Bricksupplierinphugewadi />} />
<Route path="/bricks-suppliers-in-dapodi-pune" element={<Bricksupplierindapolipune />} />
<Route path="/bricks-suppliers-in-sangvi" element={<Bricksupplierinsanghvi />} />
<Route path="/bricks-suppliers-in-new-sangvi" element={<Bricksuppliesrinnewsanghvi />} />
<Route path="/bricks-suppliers-in-old-sangvi" element={<Bricksupplierinoldsangvi />} />
<Route path="/bricks-suppliers-in-talawade" element={<Bricksuppplierintalawade />} />
<Route path="/bricks-suppliers-in-mamurdi" element={<Bricksupplierinmumurdi />} />
<Route path="/bricks-suppliers-in-jadhavwadi" element={<Bricksupplierinjadhawadi />} />
<Route path="/bricks-suppliers-in-indrayani-nagar" element={<Bricksupplierinindrayani />} />
<Route path="/bricks-suppliers-in-sant-tukaram-nagar" element={<Bricksupplierinsanttukaram />} />
<Route path="/bricks-suppliers-in-nehrunagar" element={<Bricksuppliresinnehrunagar />} />
<Route path="/bricks-suppliers-in-yamunanagar" element={<Bricksupplierinyamunanagar />} />
<Route path="/bricks-suppliers-in-morewadi" element={<Bricksuppliersinmorewadi />} />
<Route path="/bricks-suppliers-in-chinchwadgaon" element={<Bricksupplierinchichwadgaon />} />
<Route path="/bricks-suppliers-in-pimpri-gaon" element={<Bricksuppliersinpimprichichwad />} />
<Route path="/bricks-suppliers-in-pimpri-colony" element={<Bricksupplierinpimprichichwadcolony />} />
<Route path="/bricks-suppliers-in-keshav-nagar-chinchwad" element={<Bricksupplierinkeshavnagarchichwad />} />
<Route path="/bricks-suppliers-in-walhekarwadi" element={<Bricksupplierinwalhekarwadi />} />
<Route path="/bricks-suppliers-in-ganesh-nagar-bhosari" element={<Bricksuppliersinganeshnagarbhosari />} />
<Route path="/bricks-suppliers-in-landewadi-bhosari" element={<Bricksupplierinlandewadibhosari />} />
<Route path="/bricks-suppliers-in-wadmukhwadi" element={<Bricksupplierinwadmukhwadi />} />
<Route path="/bricks-suppliers-in-chikhali-patil-nagar" element={<Bricksupplierinchikhalipatil />} />
<Route path="/bricks-suppliers-in-kudalwadi" element={<Bricksupplierinkudalwadi />} />
<Route path="/bricks-suppliers-in-triveni-nagar" element={<Bricksuplierintriveninagar />} />
<Route path="/bricks-suppliers-in-chinchwad-midc" element={<Bricksupplierinchichwadmidc />} />
<Route path="/bricks-suppliers-in-bhosari-midc" element={<Bricksupplierinbhosarimidc />} />
<Route path="/bricks-suppliers-in-talawade-midc" element={<Bricksupplierintalawademidc />} />
<Route path="/bricks-suppliers-in-spine-road" element={<Bricksupplierinspineroad />} />
<Route path="/bricks-suppliers-in-dange-chowk" element={<Bricksupplierindangechown />} />
<Route path="/bricks-suppliers-in-nashik-phata" element={<Bricksupplierinnashikphata />} />
<Route path="/bricks-suppliers-in-bhakti-shakti-nigdi" element={<Bricksupplierinbhaktishaktinigdi />} />
<Route path="/bricks-suppliers-in-vallabh-nagar" element={<Bricksupplierinvallabh />} />
<Route path="/bricks-suppliers-in-dehu-road" element={<Bricksuppliesindehuroad />} />
<Route path="/bricks-suppliers-in-somatane-phata" element={<Bricksupplierinsomatanephata />} />
<Route path="/bricks-suppliers-in-mahalunge" element={<Bricksupplierinmahalungee />} />
<Route path="/bricks-suppliers-in-chimbali" element={<Bricksupplierinchibali />} />
<Route path="/fly-ash-bricks-suppliers-in-talawade-midc" element={<Flyashbricksupplierintalawade />} />
<Route path="/clay-bricks-suppliers-in-talawade-midc" element={<Claybricksuppliersintalawade />} />
<Route path="/paving-blocks-suppliers-in-talawade-midc" element={<Pavingblockssupplierintalawade />} />
<Route path="/red-clay-bricks-suppliers-in-talawade-midc" element={<Redclaybricksupplierintalawade />} />
<Route path="/siporex-blocks-suppliers-in-talawade-midc" element={<Siporexblocksupplierintalawade />} />
<Route path="/aac-blocks-suppliers-in-talawade-midc" element={<AACblocksupplierintalawademidc />} />
<Route path="/cement-bricks-suppliers-in-talawade-midc" element={<Cementbricksupplierintalawade />} />
<Route path="/red-bricks-9-inch-brick-in-pune" element={<Redbrick9inchbrickinpune />} />
<Route path="/6-inch-red-brick-size-in-inches-supplier-in-pune" element={<Sixinchredbricksizeininchsupplierinpune />} />
<Route path="/4-inch-brick-supplier-in-pune" element={<Fourinchbricksupplierinpune />} />
<Route path="/fly-ash-bricks-suppliers-in-pune" element={<Flyashbricksupplierinpune />} />
<Route path="/paver-block-suppliers-in-pune" element={<Paverblocksupplierinpune />} />
<Route path="/red-clay-brick-suppliers-in-pune" element={<Redclaybricksupplierinpune />} />
<Route path="/siporex-block-suppliers-in-pune" element={<Siporexblocksupplierinpune />} />
<Route path="/cement-bricks-supplier-in-pune" element={<Cementblicksupplierinpune />} />
<Route path="/red-bricks-9-inch-brick-supplier-in-pcmc" element={<Redbricknineinchbricksupplierinpcmc />} />
<Route path="/6-inch-red-brick-size-supplier-in-pcmc" element={<Sixinchredbricksizesupplierinpcmc />} />
<Route path="/fly-ash-bricks-suppliers-in-pcmc" element={<Flyashbricksupplierinpcmc />} />
<Route path="/clay-bricks-suppliers-in-pcmc" element={<Claybricksupplierinpcmc />} />
<Route path="/paver-block-suppliers-in-pcmc" element={<Paverblocksupplierinpcmc />} />
<Route path="/red-clay-brick-suppliers-in-pcmc" element={<Redclaybricksuppliersinpcmc />} />
<Route path="/siporex-block-suppliers-in-pcmc" element={<Siporexblockinpcmc />} />
<Route path="/aac-blocks-suppliers-in-pcmc" element={<AACblocksupplierinpcmc />} />
<Route path="/cement-bricks-supplier-in-pcmc" element={<Cementbricksupplierinpcmc />} />
<Route path="/pimpri-chinchwad-bricks-suppliers" element={<Pimprichichwadbricksupplier />} />
<Route path="/brick-suppliers-for-building-construction" element={<Bricksupplierforbuildingconstruction />} />
<Route path="/brick-suppliers-near-me" element={<Bricksupplirenearme />} />

      </Routes>



      <Footer />
    </Router>
  );
}

export default App;
