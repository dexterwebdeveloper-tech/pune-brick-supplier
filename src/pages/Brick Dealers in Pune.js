// import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Brickdealerinpune() {

const cardData = {
    keyword: "Brick Dealers in Pune",

    headingDescription:
      "Simplify your construction material purchasing with Pune Brick Supplier, offering brick and building block solutions for contractors, builders, property developers, and individual homeowners. Explore a diverse product range covering Fly Ash Bricks, Clay Bricks, Red Clay Bricks, Cement Bricks, AAC Blocks, Siporex Blocks, and Paving Blocks. Our brick dealership enquiries cater to small residential projects, commercial developments, industrial construction, landscaping, and large-scale masonry requirements. Customers across Pune, Pimpri Chinchwad, Hadapsar, Wagholi, and surrounding areas can request product information, compare material options, discuss wholesale quantities, and arrange suitable construction material procurement according to their budgets and project schedules.",

    topPlaces: [
      {
        title: "Residential Masonry Bricks",
        description:
          "Explore suitable masonry bricks for independent houses, bungalows, residential apartments, and property extensions. Traditional clay bricks and fly ash bricks offer different construction material choices according to wall specifications, architectural preferences, and available building budgets."
      },
      {
        title: "Commercial Grade Fly Ash Bricks",
        description:
          "Meet commercial building requirements with fly ash bricks selected according to appropriate material grades and construction specifications. These masonry products suit office complexes, retail establishments, institutional buildings, and commercial developments requiring consistent brick dimensions and organised installation."
      },
      {
        title: "Traditional Red Building Bricks",
        description:
          "Discover conventional red building bricks for house construction, masonry walls, compound structures, and decorative architectural applications. Pune Brick Supplier assists customers with red brick selection, available sizes, purchase quantities, and material quotations for different construction requirements."
      },
      {
        title: "Cement Masonry Bricks",
        description:
          "Consider cement masonry bricks for suitable building walls, industrial structures, boundary walls, and commercial construction applications. Compare product dimensions, material composition, strength characteristics, and quantity requirements before selecting appropriate cement-based masonry products for your construction project."
      },
      {
        title: "AAC Wall Construction Blocks",
        description:
          "Plan modern wall construction using lightweight AAC blocks suitable for residential apartments, commercial buildings, and internal partitions. Their aerated concrete structure contributes to reduced masonry weight and thermal insulation when selected according to approved engineering requirements."
      },
      {
        title: "Siporex Partition Wall Blocks",
        description:
          "Create suitable internal wall partitions with Siporex blocks for residential properties, office interiors, institutional buildings, and commercial premises. Lightweight block construction supports modern architectural layouts while allowing customers to explore different dimensions and installation requirements."
      },
      {
        title: "Decorative Garden Paving Blocks",
        description:
          "Improve garden pathways, landscaped courtyards, residential entrances, and recreational spaces with decorative paving blocks. Explore attractive patterns, colours, surface finishes, and suitable block thicknesses according to outdoor design preferences, pedestrian usage, and landscaping project requirements."
      },
      {
        title: "Clay Bricks For Compound Walls",
        description:
          "Source suitable clay bricks for residential boundaries, commercial property enclosures, and compound wall construction. Material selection should consider brick strength, weather exposure, water absorption, structural design, and applicable masonry specifications for the intended construction environment."
      },
      {
        title: "Industrial Parking Paver Blocks",
        description:
          "Explore paving block options for industrial parking areas, factory entrances, warehouse compounds, and commercial vehicle movement zones. Appropriate material grades, block thicknesses, base preparation, and installation methods help accommodate anticipated traffic loads and surface usage requirements."
      },
      {
        title: "Bulk Supply Construction Blocks",
        description:
          "Arrange large-volume construction block enquiries for housing developments, commercial towers, institutional projects, and industrial buildings. Compare AAC blocks, Siporex blocks, and cement masonry products according to project specifications, estimated quantities, procurement schedules, and construction budgets."
      }
    ],

    services: [
      {
        name: "Brick Dealers in Pune",
        description:
          "Pune Brick Supplier assists customers with brick dealership enquiries covering traditional masonry bricks, lightweight construction blocks, and outdoor paving materials. Explore suitable product categories, available dimensions, purchase quantities, and material supply arrangements for different building projects."
      },
      {
        name: "Bricks Dealers Near Me Pune",
        description:
          "Searching for convenient brick dealers near your construction location in Pune? Share your project address, preferred brick category, estimated material quantity, and delivery requirements to explore suitable purchasing arrangements and construction material transportation quotations."
      },
      {
        name: "Red Brick Dealers Pune",
        description:
          "Purchase suitable red bricks for conventional masonry construction, residential developments, commercial properties, and compound walls. Pune Brick Supplier helps customers compare available red clay brick dimensions, material characteristics, quantity requirements, and project-specific purchase quotations."
      },
      {
        name: "Fly Ash Brick Dealers Pune",
        description:
          "Discover fly ash brick dealership options for modern construction projects requiring consistent masonry units. Builders and contractors can enquire about available brick grades, dimensional specifications, material strength, bulk quantities, and suitable procurement arrangements for ongoing developments."
      },
      {
        name: "Clay Brick Dealers Pune",
        description:
          "Find traditional clay brick options for residential construction, building extensions, commercial masonry, and property boundary walls. Compare brick sizes, firing characteristics, surface conditions, water absorption properties, and required purchase quantities according to your construction specifications."
      },
      {
        name: "AAC Block Dealers Pune",
        description:
          "Access lightweight AAC block purchase enquiries for apartment construction, commercial buildings, office partitions, and institutional developments. Pune Brick Supplier assists customers with available block dimensions, material requirements, quantity estimates, and procurement quotations for modern masonry applications."
      },
      {
        name: "Siporex Block Dealers Pune",
        description:
          "Select suitable Siporex blocks for lightweight masonry applications requiring reduced wall weight and thermal insulation considerations. Explore available product dimensions, partition wall requirements, material quantities, and construction supply enquiries according to approved architectural and engineering specifications."
      },
      {
        name: "Cement Brick Dealers Pune",
        description:
          "Meet cement brick purchasing requirements for residential buildings, commercial establishments, industrial facilities, and compound wall projects. Customers can request information about brick dimensions, material specifications, available quantities, purchase rates, and construction site transportation arrangements."
      },
      {
        name: "Paving Block Dealers Pune",
        description:
          "Discover paving block dealership options for residential landscaping, commercial parking areas, pedestrian pathways, garden spaces, and industrial compounds. Choose suitable block designs, colours, surface textures, thicknesses, and material grades according to outdoor development requirements."
      },
      {
        name: "Wholesale Brick Dealers Pune",
        description:
          "Streamline large construction material purchases through wholesale brick dealership enquiries in Pune. Contractors, builders, developers, and material retailers can discuss volume-based quotations, product availability, order requirements, and transportation arrangements for extensive masonry construction projects."
      },
      {
        name: "Building Material Dealers Pune",
        description:
          "Source essential masonry products and paving materials through Pune Brick Supplier for residential, commercial, and industrial construction. Explore multiple brick categories and lightweight building blocks while comparing material specifications, purchasing requirements, and project-specific supply quotations."
      },
      {
        name: "Best Bricks Dealers Pune",
        description:
          "Evaluate brick dealers according to product variety, material specifications, pricing clarity, order handling, and customer assistance. Pune Brick Supplier helps construction customers explore appropriate brick and block purchasing options aligned with individual project requirements and budgets."
      },
      {
        name: "Bricks Distributors Pune",
        description:
          "Explore brick distribution enquiries for construction companies, building material retailers, civil contractors, and property developers. Discuss required product categories, procurement volumes, supply schedules, transportation conditions, and commercial quotations according to your construction material distribution requirements."
      },
      {
        name: "Authorized Brick Dealers Pune",
        description:
          "When purchasing branded construction blocks or specified masonry products, verify dealership authorisation, manufacturer documentation, and product specifications. Pune Brick Supplier assists customers with relevant product sourcing enquiries and available material information before confirming construction material purchases."
      },
      {
        name: "Construction Brick Dealers Pune",
        description:
          "Arrange suitable construction brick purchases for new buildings, renovation projects, commercial developments, and industrial structures. Explore traditional clay bricks, cement bricks, fly ash bricks, and aerated concrete blocks according to approved masonry designs and project requirements."
      },
      {
        name: "Bricks Dealers in Pimpri Chinchwad",
        description:
          "Fulfil construction material requirements across Pimpri Chinchwad, Akurdi, Nigdi, Chikhali, Bhosari, and nearby areas through suitable brick dealership enquiries. Product options support residential developments, manufacturing facilities, commercial properties, and individual house construction projects."
      },
      {
        name: "Brick Dealers in Hadapsar",
        description:
          "Coordinate masonry material purchasing for residential societies, commercial complexes, office buildings, and property developments in Hadapsar. Pune Brick Supplier assists with brick and block enquiries for construction locations around Magarpatta, Manjari, Fursungi, and surrounding neighbourhoods."
      },
      {
        name: "Brick Dealers in Wagholi",
        description:
          "Support expanding construction projects in Wagholi with suitable brick and building block purchase options. Builders, contractors, and homeowners can discuss material categories, estimated quantities, product specifications, transportation requirements, and quotations for residential and commercial developments."
      },
      {
        name: "Bulk Brick Dealers Pune",
        description:
          "Organise extensive brick procurement for housing schemes, commercial towers, factories, warehouses, and infrastructure developments. Bulk dealership enquiries allow customers to discuss required material volumes, available stock, quantity-based pricing, loading arrangements, and phased construction supply schedules."
      },
      {
        name: "Affordable Brick Dealers Pune",
        description:
          "Find economical masonry material purchasing options by comparing brick categories, unit prices, order quantities, transportation charges, and installation requirements. Pune Brick Supplier assists customers with budget-oriented product enquiries while considering essential construction specifications and material suitability."
      }
    ],

    tableData: [
      ["Brick Dealers in Pune"],
      ["Bricks Dealers Near Me Pune"],
      ["Red Brick Dealers Pune"],
      ["Fly Ash Brick Dealers Pune"],
      ["Clay Brick Dealers Pune"],
      ["AAC Block Dealers Pune"],
      ["Siporex Block Dealers Pune"],
      ["Cement Brick Dealers Pune"],
      ["Paving Block Dealers Pune"],
      ["Wholesale Brick Dealers Pune"],
      ["Building Material Dealers Pune"],
      ["Best Bricks Dealers Pune"],
      ["Bricks Distributors Pune"],
      ["Authorized Brick Dealers Pune"],
      ["Construction Brick Dealers Pune"],
      ["Bricks Dealers in Pimpri Chinchwad"],
      ["Brick Dealers in Hadapsar"],
      ["Brick Dealers in Wagholi"],
      ["Bulk Brick Dealers Pune"],
      ["Affordable Brick Dealers Pune"]
    ],

    whychoose: [
      {
        WhyChooseheading: "One Stop Brick Dealership Solutions For Different Masonry Material Requirements",
        WhyChoosedescription:
          "Reduce the effort involved in sourcing different construction materials through Pune Brick Supplier. Explore traditional building bricks, modern aerated concrete blocks, cement masonry products, and decorative paving materials according to your construction requirements and purchasing preferences."
      },
      {
        WhyChooseheading: "Flexible Brick Purchasing Options For Small Contractors And Large Property Developers",
        WhyChoosedescription:
          "Whether constructing an individual bungalow or managing a large residential township, customers can discuss suitable material quantities and purchasing arrangements. Our dealership enquiries accommodate different project scales, construction stages, budget considerations, and masonry material requirements."
      },
      {
        WhyChooseheading: "Detailed Brick Product Comparisons Before Finalising Your Construction Material Order",
        WhyChoosedescription:
          "Make informed purchasing decisions by comparing brick dimensions, material composition, strength characteristics, intended applications, and overall masonry costs. Relevant product information helps customers identify appropriate construction materials according to architectural plans and approved engineering specifications."
      },
      {
        WhyChooseheading: "Dealer Level Wholesale Brick Quotations For Commercial And Residential Building Projects",
        WhyChoosedescription:
          "Request customised wholesale quotations based on your preferred brick category, required material volume, construction site location, and procurement schedule. Quantity-specific enquiries help contractors and developers evaluate purchasing expenses and organise construction material requirements more effectively."
      },
      {
        WhyChooseheading: "Local Brick Dealership Enquiries For Hadapsar Wagholi PCMC And Pune Construction Sites",
        WhyChoosedescription:
          "Access location-specific building material enquiries for construction projects throughout Pune and surrounding development areas. Customers can discuss suitable product availability, site transportation requirements, order quantities, and purchasing arrangements based on their residential, commercial, or industrial project locations."
      },
      {
        WhyChooseheading: "Suitable Brick And Block Recommendations Based On Wall Construction Applications",
        WhyChoosedescription:
          "Different construction applications require appropriate masonry material selection. Pune Brick Supplier assists customers in exploring brick and block options for internal partitions, external walls, compound structures, industrial buildings, and outdoor paving according to approved construction specifications."
      },
      {
        WhyChooseheading: "Organised Brick Order Handling And Construction Material Procurement Assistance",
        WhyChoosedescription:
          "Keep construction material purchasing organised by discussing product specifications, estimated quantities, order requirements, loading arrangements, and preferred delivery schedules in advance. Coordinated procurement enquiries help construction teams plan material requirements alongside ongoing masonry and development activities."
      },
      {
        WhyChooseheading: "Customer Focused Brick Dealership Support With Clear Purchasing Information",
        WhyChoosedescription:
          "Receive relevant assistance throughout your brick purchasing enquiry, from initial product selection to quotation discussions and supply coordination. Pune Brick Supplier focuses on helping customers understand available material options, purchasing conditions, transportation requirements, and project-specific procurement expenses."
      }
    ]
  };


const faqData = [
    {
      question: "Why choose professional Brick Dealers in Pune for construction materials?",
      answer: "Pune Brick Supplier helps customers explore suitable brick varieties, compare material specifications, request competitive quotations, and plan construction material procurement.",
    },
    {
      question: "Which construction products can I purchase through brick dealers?",
      answer: "Product enquiries include red clay bricks, fly ash bricks, cement bricks, clay bricks, paving blocks, Siporex blocks, and AAC blocks.",
    },
    {
      question: "Looking for affordable brick dealers for residential development in Pune?",
      answer: "Homeowners can compare different brick categories, material grades, purchase quantities, and transportation expenses according to their construction budget.",
    },
    {
      question: "Do local brick dealers cater to industrial construction requirements?",
      answer: "Industrial material enquiries can accommodate factory buildings, warehouses, manufacturing units, commercial complexes, and infrastructure development projects.",
    },
    {
      question: "How can customers compare brick prices from different dealers?",
      answer: "Compare quotations based on brick dimensions, strength, material grade, quantity, transportation charges, and applicable taxes before confirming an order.",
    },
    {
      question: "Searching for brick dealers near Pune's developing residential areas?",
      answer: "Material supply enquiries can cover Kharadi, Undri, Hadapsar, Baner, Bavdhan, Punawale, Tathawade, and surrounding residential locations.",
    },
    {
      question: "Is it possible to request brick samples before bulk purchasing?",
      answer: "Customers can enquire about product samples to evaluate surface texture, dimensional accuracy, material composition, and suitability before placing larger orders.",
    },
    {
      question: "Can brick dealers supply paving blocks for outdoor development?",
      answer: "Paving block enquiries are suitable for parking spaces, garden pathways, residential driveways, commercial premises, and landscaping projects.",
    },
    {
      question: "What should contractors verify before selecting a brick dealership?",
      answer: "Contractors should evaluate product quality, material availability, pricing transparency, delivery arrangements, and the dealer's ability to fulfil project requirements.",
    },
    {
      question: "Ready to book construction bricks from a dealer in Pune?",
      answer: "Contact Pune Brick Supplier with your material preferences, required quantity, project address, and purchasing schedule to discuss suitable supply options.",
    },
  ];

  const testimonials = [
    {
      id: 1,
      name: "Mr. Amol Deshmukh",
      feedback: "Comparing different brick varieties for our warehouse project became easier with Pune Brick Supplier. The material specifications and bulk quotation guidance were useful.",
      rating: 5,
    },
    {
      id: 2,
      name: "Mrs. Vaishali Patil",
      feedback: "Our bungalow development required cement bricks and paving blocks. The product information helped us plan construction material purchases according to our budget.",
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
  "name": "Brick Dealers in Pune",
  "image": "https://www.punebricksupplier.com/assets/images/brick-dealers-in-pune.webp",
  "description": "Find suitable masonry products for your upcoming construction project with Pune Bricks Suppliers. Our wholesale construction brick and block distribution solutions for builders and civil contractors cover Red Clay Bricks, Fly Ash Bricks, Cement Bricks, Clay Bricks, Siporex Blocks, AAC Blocks and Paving Blocks. Whether planning boundary walls, building partitions, residential structures or outdoor paving, customers can enquire about material specifications, available sizes, bulk purchase rates and construction site delivery across Pune and PCMC.",
  "brand": {
    "@type": "Brand",
    "name": "Pune Bricks Suppliers"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "18763"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://www.punebricksupplier.com/brick-dealers-in-pune"
  }
};





  return (
    <div>



<Helmet>
  <title>Brick Dealers in Pune | Wholesale Construction Brick and Block Distributors for Builders and Civil Contractors | +91 9075153184</title>

  <meta
    name="description"
    content="Contact Pune Bricks Suppliers for Brick Dealers in Pune, wholesale construction bricks, AAC Blocks, Siporex Blocks and Paving Blocks. Call +91 9075153184."
  />

  <meta
    name="keywords"
    content="Brick Dealers in Pune, Bricks Dealers Near Me Pune, Red Brick Dealers Pune, Fly Ash Brick Dealers Pune, Clay Brick Dealers Pune, AAC Block Dealers Pune, Siporex Block Dealers Pune, Cement Brick Dealers Pune, Paving Block Dealers Pune, Wholesale Brick Dealers Pune"
  />

  <link
    rel="canonical"
    href="https://www.punebricksupplier.com/brick-dealers-in-pune"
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
              <img src='/images/keyword/3.jpg' alt='img' className='img-fluid' />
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

export default Brickdealerinpune;