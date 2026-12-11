// import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function BricksSuppliersInkhed() {

const cardData = {
    keyword: "Bricks Suppliers in Khed",

    headingDescription:
      "Pune Brick Supplier assists homeowners, industrial contractors, property developers, and building material dealers searching for bricks suppliers in Khed, Pune district. Explore red bricks, fly ash bricks, clay bricks, cement bricks, concrete blocks, AAC blocks, and CLC blocks for residential, commercial, agricultural, and industrial construction projects. From independent houses in Rajgurunagar to manufacturing facilities around Chakan and Khed City, customers can enquire about suitable masonry products, factory-linked procurement, wholesale quotations, and bulk purchasing arrangements. Compare material specifications, brick prices, construction quantities, regional sourcing options, and site delivery requirements according to your approved building plans and construction budget.",

    topPlaces: [
      {
        title: "Fly Ash Bricks For Industrial Units",
        description:
          "Fly ash bricks provide masonry options for approved manufacturing facilities, engineering workshops, and industrial developments across Khed. Evaluate dimensional consistency, documented compressive strength, surface finish, mortar requirements, manufacturing availability, construction quantities, and bulk material purchasing expenses."
      },
      {
        title: "Red Bricks For Village Residences",
        description:
          "Traditional burnt red bricks offer conventional masonry options for independent houses, village residences, and residential property extensions. Compare natural clay composition, firing consistency, water absorption characteristics, documented material strength, actual brick dimensions, and regional purchasing quantities."
      },
      {
        title: "Country Moulded Clay Bricks",
        description:
          "Country moulded clay bricks provide traditional masonry finishes for rural housing, agricultural properties, and countryside bungalow developments. Evaluate natural colour variations, surface textures, moulding consistency, kiln firing characteristics, documented material performance, construction quantities, and local procurement expenses."
      },
      {
        title: "Cement Bricks For Commercial Sheds",
        description:
          "Cement masonry bricks offer construction options for approved commercial sheds, equipment storage rooms, industrial utility structures, and agricultural buildings. Compare aggregate composition, curing characteristics, documented compressive strength, actual dimensions, material density, and construction site purchasing requirements."
      },
      {
        title: "Concrete Blocks For Manufacturing Facilities",
        description:
          "Precast concrete blocks provide masonry options for approved manufacturing facilities, warehouse enclosures, and industrial service buildings. Evaluate solid and hollow configurations, documented strength classifications, dimensional consistency, individual block weight, construction quantities, and bulk transportation requirements."
      },
      {
        title: "AAC Blocks For Staff Housing",
        description:
          "Appropriately specified AAC blocks offer lightweight masonry options for employee accommodation, residential apartment developments, and industrial administrative buildings. Compare suitable wall thicknesses, documented density classifications, thermal characteristics, compatible adhesives, cubic metre requirements, and complete installation expenses."
      },
      {
        title: "CLC Blocks For Office Divisions",
        description:
          "Cellular lightweight concrete blocks provide masonry options for approved office partitions, industrial administration interiors, and residential room divisions. Evaluate foam concrete composition, documented density and strength classifications, curing characteristics, actual block dimensions, compatible finishes, and purchasing quantities."
      },
      {
        title: "Solid Bricks For Agricultural Buildings",
        description:
          "Solid masonry bricks offer construction options for approved agricultural storage facilities, farm equipment rooms, and rural property utility buildings. Compare red clay, fly ash, and cement brick varieties according to documented strength, dimensional accuracy, moisture exposure, and material requirements."
      },
      {
        title: "Factory Pressed Fly Ash Bricks",
        description:
          "Factory pressed fly ash bricks are manufactured using suitable binder mixtures, mechanical compaction, and controlled curing techniques. Evaluate raw material composition, surface uniformity, dimensional tolerances, documented compressive strength, production batch consistency, factory-linked availability, and wholesale purchasing quotations."
      },
      {
        title: "Budget Friendly Rural Masonry Bricks",
        description:
          "Economical masonry products can support rural housing developments and small commercial construction projects when selected according to approved specifications. Compare individual brick rates, usable wall coverage, mortar consumption, transportation distances, purchasing quantities, and complete masonry installation expenses."
      }
    ],

    services: [
      {
        name: "Bricks Suppliers in Khed",
        description:
          "Pune Brick Supplier assists customers with masonry material procurement for residential properties, industrial facilities, commercial buildings, and agricultural structures across Khed. Explore suitable brick categories, documented product specifications, construction quantities, wholesale purchasing quotations, and regional construction site delivery arrangements."
      },
      {
        name: "Bricks Manufacturers in Khed",
        description:
          "Construction professionals searching for brick manufacturers can evaluate regional production sources serving Khed according to manufacturing machinery, raw material composition, moulding techniques, curing or firing processes, documented quality specifications, production capacity, factory-linked quotations, and bulk material purchasing requirements."
      },
      {
        name: "Red Bricks Suppliers in Khed",
        description:
          "Independent houses, traditional village residences, farmhouse developments, and residential property extensions can incorporate suitable burnt red bricks. Compare natural clay composition, kiln firing consistency, water absorption characteristics, documented compressive strength, actual brick dimensions, purchasing quantities, and regional transportation expenses."
      },
      {
        name: "Fly Ash Bricks Suppliers in Khed",
        description:
          "Engineering facilities, manufacturing units, residential developments, and commercial construction projects can incorporate appropriately specified fly ash bricks. Evaluate dimensional accuracy, documented strength classifications, surface consistency, mortar consumption, estimated wall coverage, wholesale purchasing quantities, and industrial construction site delivery arrangements."
      },
      {
        name: "Clay Bricks Suppliers in Khed",
        description:
          "Traditional rural architecture, farmhouse elevations, village houses, and decorative masonry projects can incorporate suitable natural clay bricks. Compare earthy colour variations, surface textures, moulding consistency, kiln firing characteristics, documented material performance, required construction quantities, and regional material procurement expenses."
      },
      {
        name: "Cement Bricks Suppliers in Khed",
        description:
          "Industrial utility buildings, agricultural storage rooms, commercial workshops, and approved property enclosures require suitable cement masonry products. Explore available brick dimensions, aggregate composition, curing characteristics, documented compressive strength, material density, purchasing quantities, and location-specific construction material transportation requirements."
      },
      {
        name: "Concrete Bricks Suppliers in Khed",
        description:
          "Warehouse facilities, manufacturing buildings, industrial service structures, and approved commercial enclosures can incorporate suitable concrete masonry products. Evaluate solid and hollow configurations, documented strength classifications, actual block dimensions, individual unit weight, construction quantities, wholesale quotations, and regional delivery expenses."
      },
      {
        name: "AAC Blocks Suppliers in Khed",
        description:
          "Modern apartment buildings, employee accommodation projects, and industrial administration facilities can incorporate appropriately specified AAC blocks. Compare suitable wall thicknesses, documented density classifications, thermal characteristics, dimensional accuracy, compatible adhesives, cubic metre purchasing requirements, and complete masonry installation expenses."
      },
      {
        name: "CLC Blocks Suppliers in Khed",
        description:
          "Commercial office interiors, industrial workspace partitions, and residential room divisions can incorporate suitable cellular lightweight concrete blocks. Evaluate foam concrete composition, curing characteristics, documented density and strength classifications, actual block dimensions, compatible finishing materials, purchasing quantities, and transportation arrangements."
      },
      {
        name: "Bricks Dealers in Khed",
        description:
          "Homeowners, civil contractors, and local building material retailers can explore regional brick dealer purchasing arrangements across Khed. Compare available masonry product categories, manufacturer identification, documented material specifications, dealer inventory, retail and wholesale quotations, required purchasing quantities, and delivery expenses."
      },
      {
        name: "Wholesale Bricks Suppliers in Khed",
        description:
          "Industrial contractors, housing developers, and building material distributors can explore wholesale brick procurement options for ongoing construction requirements. Compare minimum order quantities, manufacturing availability, documented product specifications, quantity-based commercial quotations, loading expenses, transportation charges, and recurring material purchasing conditions."
      },
      {
        name: "Bricks Price in Khed",
        description:
          "Brick prices in Khed depend on material composition, actual dimensions, documented strength classifications, manufacturing techniques, purchasing quantities, and transportation distances. Request product-specific quotations for red bricks, fly ash bricks, cement bricks, and concrete blocks to evaluate complete delivered costs."
      },
      {
        name: "Red Bricks Price in Khed",
        description:
          "Red brick purchasing rates vary according to natural clay quality, kiln firing consistency, actual brick dimensions, material grade, and seasonal production availability. Compare individual brick quotations, wholesale purchasing rates, applicable taxes, transportation expenses, and unloading charges before confirming material orders."
      },
      {
        name: "Fly Ash Bricks Price in Khed",
        description:
          "Fly ash brick prices depend on raw material proportions, binder composition, mechanical compaction, documented compressive strength, actual dimensions, and purchasing quantities. Customers can request quantity-based quotations covering individual brick rates, wholesale commercial conditions, transportation expenses, and complete delivered material costs."
      },
      {
        name: "Brick Factory in Khed",
        description:
          "Factory-linked purchasing enquiries help customers evaluate regional brick manufacturing sources serving Khed construction projects. Compare raw material preparation, production machinery, moulding techniques, curing or firing infrastructure, documented quality control procedures, manufacturing capacity, minimum order requirements, and material dispatch arrangements."
      },
      {
        name: "Construction Bricks Suppliers in Khed City",
        description:
          "Manufacturing facilities, engineering establishments, logistics buildings, and commercial infrastructure around Khed City require masonry products compatible with approved construction specifications. Explore fly ash bricks, cement bricks, concrete blocks, and lightweight masonry products according to documented strength, bulk quantities, and delivery requirements."
      },
      {
        name: "Bulk Bricks Suppliers in Khed",
        description:
          "Extensive industrial developments, residential housing schemes, and commercial construction projects require organised bulk masonry material procurement. Evaluate manufacturing capacity, available production batches, volume-based purchasing quotations, multiple truckload requirements, construction site storage arrangements, industrial entry conditions, and phased material delivery schedules."
      },
      {
        name: "Bricks Suppliers Near Khed",
        description:
          "Customers developing properties around Rajgurunagar, Chakan, Kanhersar, and neighbouring Khed villages can explore regional masonry material sourcing options. Purchasing enquiries consider nearby manufacturing and distribution sources, required brick categories, available quantities, transportation distances, site accessibility, and complete delivered quotations."
      },
      {
        name: "Affordable Bricks Suppliers in Khed",
        description:
          "Budget-conscious construction projects can explore economical masonry products compatible with approved building specifications. Compare red bricks, fly ash bricks, and cement masonry units according to individual rates, usable wall coverage, mortar consumption, purchasing quantities, transportation expenses, and complete installation costs."
      },
      {
        name: "Bricks Delivery Service Khed",
        description:
          "Arrange brick and block delivery enquiries for village residences, industrial facilities, commercial establishments, and agricultural construction projects across Khed. Share required material categories, purchasing quantities, construction site addresses, preferred dispatch dates, approach road conditions, vehicle accessibility, and unloading requirements."
      }
    ],

    tableData: [
      ["Bricks Suppliers in Khed"],
      ["Bricks Manufacturers in Khed"],
      ["Red Bricks Suppliers in Khed"],
      ["Fly Ash Bricks Suppliers in Khed"],
      ["Clay Bricks Suppliers in Khed"],
      ["Cement Bricks Suppliers in Khed"],
      ["Concrete Bricks Suppliers in Khed"],
      ["AAC Blocks Suppliers in Khed"],
      ["CLC Blocks Suppliers in Khed"],
      ["Bricks Dealers in Khed"],
      ["Wholesale Bricks Suppliers in Khed"],
      ["Bricks Price in Khed"],
      ["Red Bricks Price in Khed"],
      ["Fly Ash Bricks Price in Khed"],
      ["Brick Factory in Khed"],
      ["Construction Bricks Suppliers in Khed City"],
      ["Bulk Bricks Suppliers in Khed"],
      ["Bricks Suppliers Near Khed"],
      ["Affordable Bricks Suppliers in Khed"],
      ["Bricks Delivery Service Khed"]
    ],

    whychoose: [
      {
        WhyChooseheading: "Construction Brick Procurement For Khed City Industrial Parks And Large Scale Manufacturing Infrastructure",
        WhyChoosedescription:
          "Pune Brick Supplier assists industrial contractors with masonry material enquiries for manufacturing facilities, engineering workshops, administrative buildings, and logistics infrastructure. Product selection considers approved construction specifications, documented material strength, suitable brick dimensions, manufacturing availability, bulk purchasing quantities, and project development schedules."
      },
      {
        WhyChooseheading: "Traditional Masonry Brick Selection For Rajgurunagar Residential Properties And Surrounding Khed Taluka Village Housing",
        WhyChoosedescription:
          "Independent house construction and rural property development require masonry products compatible with local building requirements. Customers can explore traditional red bricks, natural clay bricks, fly ash bricks, and cement bricks according to approved wall specifications, construction quantities, and individual housing budgets."
      },
      {
        WhyChooseheading: "Factory Linked Brick Purchasing Comparisons For Automotive Engineering And Industrial Contractors Across Khed",
        WhyChoosedescription:
          "Manufacturing sector contractors can compare regional brick production sources according to material composition, production technology, documented compressive strength, manufacturing batch consistency, factory-linked quotations, and available production capacity. Procurement enquiries support planned construction requirements for industrial expansion and facility development projects."
      },
      {
        WhyChooseheading: "Practical Brick Price Evaluation Based On Material Grade Purchasing Quantity And Regional Transportation Expenses",
        WhyChoosedescription:
          "Customers can compare red brick, fly ash brick, and cement brick quotations according to actual dimensions, documented material performance, required purchasing quantities, and transportation distances. Complete cost evaluation includes applicable taxes, loading expenses, unloading arrangements, and estimated masonry installation requirements."
      },
      {
        WhyChooseheading: "Agricultural Building Material Procurement For Farm Equipment Rooms Produce Storage Facilities And Rural Utility Structures",
        WhyChoosedescription:
          "Agricultural property owners across Khed can explore suitable solid bricks, cement bricks, and concrete masonry blocks for approved farm utility construction. Material selection considers intended building applications, documented strength classifications, moisture protection requirements, construction quantities, purchasing budgets, and rural transportation arrangements."
      },
      {
        WhyChooseheading: "Lightweight AAC And CLC Block Selection For Industrial Administration Buildings And Employee Residential Accommodation",
        WhyChoosedescription:
          "Modern industrial campuses and employee housing developments can incorporate appropriately specified lightweight masonry products. Customers can evaluate AAC and CLC blocks according to documented density classifications, compressive strength, suitable partition thicknesses, thermal characteristics, compatible jointing materials, and complete installation expenses."
      },
      {
        WhyChooseheading: "Scheduled Bulk Brick Procurement For Continuous Construction Activities Across Chakan And Khed Industrial Development Areas",
        WhyChoosedescription:
          "Large construction projects require coordinated material procurement according to planned masonry consumption. Bulk purchasing enquiries consider manufacturing lead times, available production batches, minimum order quantities, volume-based commercial quotations, construction site storage capacity, industrial vehicle entry requirements, and phased material replenishment schedules."
      },
      {
        WhyChooseheading: "Regional Brick Delivery Planning Along Pune Nashik Highway Kanhersar And Interior Khed Village Road Networks",
        WhyChoosedescription:
          "Customers across Rajgurunagar, Chakan, Kanhersar, Waki, Shiroli, and surrounding Khed villages can explore location-specific construction material delivery arrangements. Transportation planning considers sourcing distances, consignment weight, permissible vehicle capacities, highway connectivity, village road accessibility, unloading facilities, and preferred dispatch schedules."
      }
    ]
  };


  
const faqData = [
    {
      question: "How do Bricks Suppliers in Khed cater to residential and industrial construction needs?",
      answer: "Pune Brick Supplier handles material enquiries for independent houses, manufacturing facilities, warehouses, commercial properties, and infrastructure development projects across Khed Taluka.",
    },
    {
      question: "Starting a commercial construction project near Rajgurunagar?",
      answer: "Builders can explore fly ash bricks, cement bricks, red clay bricks, and AAC blocks according to approved building designs and masonry requirements.",
    },
    {
      question: "Which brick materials are suitable for industrial buildings in Khed City?",
      answer: "Fly ash bricks, cement bricks, and lightweight blocks can be considered for factory walls, administrative offices, storage facilities, and internal partitions.",
    },
    {
      question: "Can customers purchase different masonry products from Pune Brick Supplier?",
      answer: "Customers can enquire about fly ash bricks, clay bricks, red clay bricks, cement bricks, paving blocks, Siporex blocks, and AAC blocks.",
    },
    {
      question: "What areas within Khed Taluka can request brick supply quotations?",
      answer: "Material enquiries can include Rajgurunagar, Chakan, Alandi, Wada, Pait, Kadus, Kanhersar, and surrounding industrial and residential construction locations.",
    },
    {
      question: "Why should contractors consider brick density when selecting construction materials?",
      answer: "Brick density influences masonry weight, transportation requirements, and structural dead loads, making it an important consideration during construction material selection.",
    },
    {
      question: "Looking for paving blocks for factory entrances and residential driveways?",
      answer: "Paving blocks can be selected according to vehicle loads, surface durability, drainage requirements, pavement design, and outdoor landscaping preferences.",
    },
    {
      question: "Can bulk brick purchases be planned for rural construction sites in Khed?",
      answer: "Contractors can discuss required quantities, vehicle accessibility, transportation distances, unloading facilities, and scheduled material deliveries before confirming bulk purchases.",
    },
    {
      question: "How can builders compare the overall cost of different brick varieties?",
      answer: "Evaluate brick prices, wall coverage, mortar consumption, labour expenses, transportation charges, and expected material wastage to determine overall masonry costs.",
    },
    {
      question: "What is required to obtain a customised brick supply quotation in Khed?",
      answer: "Share your preferred brick type, material dimensions, estimated quantities, project address, and construction schedule with Pune Brick Supplier for a detailed quotation.",
    },
  ];

  const testimonials = [
    {
      id: 1,
      name: "Mr. Sandesh Shirole",
      feedback: "Our commercial construction near Rajgurunagar required fly ash bricks and cement bricks. Pune Brick Supplier provided helpful guidance regarding material specifications, bulk quantities, and procurement planning.",
      rating: 5,
    },
    {
      id: 2,
      name: "Mrs. Aarti Khandagale",
      feedback: "We explored red clay bricks and paving blocks for our farmhouse near Kadus. The information about material selection, quantity estimation, and transportation expenses was useful.",
      rating: 5,
    },
  ];

  
  const Images = [
    {
      place: "/images/keyword/1.jpg",
      text: "Bricks Suppliers in Pune",
      link: "bricks-suppliers-in-pune",
    },
    {
      place: "/images/keyword/2.jpg",
      text: "Brick Manufacturers in Pune",
      link: "brick-manufacturers-in-pune",
    },
    {
      place: "/images/keyword/3.jpg",
      text: "Brick Dealers in Pune",
      link: "brick-dealers-in-pune",
    },
    {
      place: "/images/keyword/4.jpg",
      text: "Bricks in Pune",
      link: "bricks-in-pune",
    },
    {
      place: "/images/keyword/5.jpg",
      text: "Best Bricks Suppliers in Pune",
      link: "best-bricks-suppliers-in-pune",
    },
    {
      place: "/images/keyword/6.jpg",
      text: "Bricks Manufacturers and Suppliers in Pune",
      link: "bricks-manufacturers-and-suppliers-in-pune",
    },
    {
      place: "/images/keyword/7.jpg",
      text: "Wholesale Bricks Suppliers in Pune",
      link: "wholesale-bricks-suppliers-in-pune",
    },
    {
      place: "/images/keyword/8.jpg",
      text: "Construction Bricks Suppliers in Pune",
      link: "construction-bricks-suppliers-in-pune",
    },
    {
      place: "/images/keyword/9.jpg",
      text: "Building Bricks Suppliers in Pune",
      link: "building-bricks-suppliers-in-pune",
    },
    {
      place: "/images/keyword/10.jpg",
      text: "Brick Suppliers Near Me Pune",
      link: "brick-suppliers-near-me-pune",
    },
    {
      place: "/images/keyword/11.jpg",
      text: "Bricks Dealers Near Me Pune",
      link: "bricks-dealers-near-me-pune",
    },
    {
      place: "/images/keyword/12.jpg",
      text: "Bricks Factory in Pune",
      link: "bricks-factory-in-pune",
    },
    {
      place: "/images/keyword/13.jpg",
      text: "Bricks Distributor in Pune",
      link: "bricks-distributor-in-pune",
    },
    {
      place: "/images/keyword/14.jpg",
      text: "Affordable Bricks Suppliers in Pune",
      link: "affordable-bricks-suppliers-in-pune",
    },
    {
      place: "/images/keyword/15.jpg",
      text: "Top Brick Manufacturers in Pune",
      link: "top-brick-manufacturers-in-pune",
    },
    {
      place: "/images/keyword/16.jpg",
      text: "Red Bricks Price in Pune",
      link: "red-bricks-price-in-pune",
    },
    {
      place: "/images/keyword/17.jpg",
      text: "6 Inch Red Brick Price in Pune",
      link: "6-inch-red-brick-price-in-pune",
    },
    {
      place: "/images/keyword/18.jpg",
      text: "Red Brick Price Pune",
      link: "red-brick-price-pune",
    },
    {
      place: "/images/keyword/19.jpg",
      text: "Red Bricks Suppliers in Pune",
      link: "red-bricks-suppliers-in-pune",
    },
    {
      place: "/images/keyword/20.jpg",
      text: "Fly Ash Bricks Manufacturers in Pune",
      link: "fly-ash-bricks-manufacturers-in-pune",
    },
    {
      place: "/images/keyword/21.jpg",
      text: "Clay Bricks Suppliers in Pune",
      link: "clay-bricks-suppliers-in-pune",
    },
    {
      place: "/images/keyword/22.jpg",
      text: "Cement Bricks Manufacturers in Pune",
      link: "cement-bricks-manufacturers-in-pune",
    },
    {
      place: "/images/keyword/23.jpg",
      text: "AAC Blocks Suppliers in Pune",
      link: "aac-blocks-suppliers-in-pune",
    },
    {
      place: "/images/keyword/24.jpg",
      text: "Concrete Bricks Suppliers in Pune",
      link: "concrete-bricks-suppliers-in-pune",
    },
    {
      place: "/images/keyword/25.jpg",
      text: "Hollow Bricks Suppliers in Pune",
      link: "hollow-bricks-suppliers-in-pune",
    },

  ];










const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Bricks Suppliers in Khed",
  "image": "https://www.punebricksupplier.com/assets/images/bricks-suppliers-in-khed.webp",
  "description": "Expanding industrial corridors and residential settlements across Khed taluka require suitable building bricks and masonry products for diverse construction applications. Pune Bricks Suppliers helps customers explore Cement Bricks, Clay Bricks, AAC Blocks, Fly Ash Bricks, Red Clay Bricks, Siporex Blocks and Paving Blocks. Contractors and property developers around Rajgurunagar, Chakan, Khed City, Wada and surrounding villages can enquire about manufacturing sources, material grades and quantity-based pricing. Obtain customised quotations for factory buildings, rural housing, commercial premises, agricultural structures and property improvement projects according to construction specifications and transportation requirements.",
  "brand": {
    "@type": "Brand",
    "name": "Pune Bricks Suppliers"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "21697"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "url": "https://www.punebricksupplier.com/bricks-suppliers-in-khed"
  }
};



  return (
    <div>



<Helmet>
  <title>Bricks Suppliers in Khed | Bulk Construction Bricks and Masonry Materials for Industrial Corridors and Rural Housing Development | +91 9075153184</title>

  <meta
    name="description"
    content="Find Bricks Suppliers in Khed for Red Bricks, Fly Ash Bricks, Clay Bricks, Cement Bricks and AAC Blocks. Request wholesale rates. Call +91 9075153184."
  />

  <meta
    name="keywords"
    content="Bricks Suppliers in Khed, Bricks Manufacturers in Khed, Red Bricks Suppliers in Khed, Fly Ash Bricks Suppliers in Khed, Clay Bricks Suppliers in Khed, Cement Bricks Suppliers in Khed, AAC Blocks Suppliers in Khed, Siporex Blocks Suppliers in Khed, Paving Blocks Suppliers in Khed, Wholesale Bricks Suppliers in Khed"
  />

  <link
    rel="canonical"
    href="https://www.punebricksupplier.com/bricks-suppliers-in-khed"
  />

  <script type="application/ld+json">
    {JSON.stringify(productSchema)}
  </script>
</Helmet>




      <section className="vir-breadcrumb-hero">
        <div className="vir-breadcrumb-container">
          <div className="vir-breadcrumb-content">
            <h1>{cardData.keyword}</h1>
          </div>
        </div>
        <div className="vir-breadcrumb-bottom-line" />
      </section>







      <section>
        <div className="container-fluid p-0" >
          <div className="row container-fluid px-md-2">
            <div className="col-12 col-md-7 bg-foootr">
              <img src='/images/keyword/79.jpg' alt='img' className='img-fluid' />
              <h3 className="py-1"
                style={{
                  color: '#183765', // Red color for the title 
                  textShadow: '5px 5px 10px rgba(255, 255, 255, 0.7)', // Light shadow effect
                  fontWeight: 'bold'
                }}


              >Pune Brick Supplier: {cardData.keyword} </h3><p className='fw-bold '>{cardData.headingDescription}</p>

              <div className="topPlaces">

                <p className="sectionLead">Top Places to visit from {cardData.keyword} </p>
                {cardData.topPlaces.map((place, index) => (
                  <article key={index} className="placeCard borderr" tabIndex="0">
                    <span className="placeBadge">{String(index + 1).padStart(2, "0")}</span>

                    <div className="placeBody">
                      <h4 className="placeTitle">{place.title}</h4>
                      <p className="placeDesc">{place.description}</p>

                    </div>

                    <span className="placeArrow" aria-hidden>›</span>
                  </article>
                ))}
              </div>





              <div className="services-section">
                {cardData.services.map((service, index) => (
                  <div className="service-card" key={index}>
                    <div className="service-content">
                      <h4>{service.name}</h4>
                      <span className="line"></span>
                      <p>{service.description}</p>
                    </div>

                    <div className="service-icon">
                      <i className="fas fa-arrow-right"></i>
                    </div>
                  </div>
                ))}
              </div>

              <div className="keyword-grid">
                {cardData.tableData.flat().map((keyword, index) => (
                  <div key={index} className="keyword-item">
                    <span className="keyword-bullet">-</span>
                    {keyword}
                  </div>
                ))}
              </div>



              <div id="why-choose-section" className="why-choose-section">

                <h2 className="section-title text-dark">
                  Why Choose <span>Pune Brick Supplier</span>
                </h2>

                <div className="bento-grid">
                  {cardData.whychoose.map((item, index) => (
                    <div className="bento-card" key={index}>

                      <div className="bento-number">
                        {String(index + 1).padStart(2, "0")}
                      </div>

                      <h4>{item.WhyChooseheading}</h4>

                      <p>{item.WhyChoosedescription}</p>

                    </div>
                  ))}
                </div>

              </div>



              <div className="row twm-faq-section-1 m-b30">


                <div className=" col-md-12 wow fadeInDown" data-wow-delay="0.2">
                  <div className="twm-faq-info-wrap">

                    <div className="section-head left">
                      <h2 className="twm-large-title site-text-dark">FAQS {cardData.keyword} For Pune Brick Supplier </h2>
                    </div>


                    <div className="twm-faq-info">
                      <div className="accordion twm-acdn" id="sf-faq-accordion">

                        <FaqSection
                          title=""
                          subtitle=""
                          items={faqData}
                        />

                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <TestimonialSectionKeyword
                testimonials={testimonials}
              />


              <ContactShowcase keyword={cardData.keyword} />
            </div>

            <div className='col-12 col-md-4' >
              <div className="routeList">
                {Images.map((e, i) => {
                  const isExternal = typeof e.link === "string" && /^https?:\/\//i.test(e.link);
                  const href = isExternal ? e.link : `/${String(e.link || "").replace(/^\/+/, "")}`;

                  return (
                    <a
                      key={e.link || i}
                      href={href}
                      className="routeItem"
                      aria-label={e.text}
                      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      <div className="routeThumb">
                        <img src={e.place} alt="" loading="lazy" />
                      </div>

                      <div className="routeMeta">
                        <h6 className="routeTitle">{e.text}</h6>
                        <span className="routeUnderline" />
                      </div>

                      <span className="routeArrow" aria-hidden>›</span>
                    </a>
                  );
                })}
              </div>




              <div>
                {/* <FleetHighway /> */}
              </div>
              <div className="pc-contact">
                <h4 className="pc-title">Contact Information</h4>

                <div className="pc-grid">
                  {/* Phones */}
                  <section className="pc-tile">
                    <header className="pc-tile-head">
                      <i className="fas fa-phone-alt"></i>
                      <span>Phone Numbers</span>
                    </header>

                    <div className="pc-list">
                      <a href="tel:+919075153184" className="pc-call">
                        +91 9075153184
                      </a>

                    </div>

                    <div className="pc-cta">
                      <a
                        href="https://wa.me/919075153184"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pc-whats"
                      >
                        <i className="bi bi-whatsapp"></i> WhatsApp
                      </a>

                      <a href="tel:+919075153184" className="pc-primary">
                        Call Now
                      </a>
                    </div>
                  </section>

                  {/* Email */}
                  <section className="pc-tile">
                    <header className="pc-tile-head">
                      <i className="fa-solid fa-envelope"></i>
                      <span>Email</span>
                    </header>

                    <a href="mailto:sales@punebricksupplier.com" className="pc-email">
                      sales@punebricksupplier.com
                    </a>
                  </section>

                  {/* Address */}
                  <section className="pc-tile">
                    <header className="pc-tile-head">
                      <i className="fa-solid fa-location-dot"></i>
                      <span>Address</span>
                    </header>

                    <address className="pc-address">
                      <strong>Pune Brick Supplier</strong><br />
                      Pune Brick Supplier, Pune, Maharashtra





                    </address>
                  </section>
                </div>
              </div>


            </div>
          </div>
        </div>
      </section>


    </div>
  );
}

export default BricksSuppliersInkhed;