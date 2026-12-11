// import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Brickmanufacturedinpune() {

 const cardData = {
    keyword: "Brick Manufacturers in Pune",

    headingDescription:
      "Discover suitable masonry products and construction material sourcing solutions with Pune Brick Supplier, connecting construction requirements with brick manufacturing and supply options across Pune. Our product range includes Fly Ash Bricks, Red Clay Bricks, Cement Bricks, Clay Bricks, AAC Blocks, Siporex Blocks, and Paving Blocks for different building applications. From individual house construction to large industrial developments, we assist customers with manufacturer-related enquiries, product specifications, bulk procurement, and factory supply quotations. Builders, developers, civil engineers, and construction contractors can explore suitable brick varieties according to structural requirements, material performance, project budgets, and scheduled construction activities.",

    topPlaces: [
      {
        title: "Machine Made Fly Ash Bricks",
        description:
          "Manufactured using suitable proportions of fly ash, binding materials, and aggregates, machine-made fly ash bricks provide consistent dimensions for masonry construction. Controlled production methods help achieve uniform shapes and surface finishes for residential and commercial building applications."
      },
      {
        title: "Kiln Fired Red Bricks",
        description:
          "Produced through clay preparation, moulding, drying, and controlled kiln firing, red bricks offer traditional masonry solutions for building construction. Appropriate firing conditions influence brick strength, colour consistency, water absorption, and suitability for different structural and architectural applications."
      },
      {
        title: "Hydraulic Press Cement Bricks",
        description:
          "Hydraulic pressing techniques can produce cement bricks with compact material composition and consistent dimensions. These construction products are suitable for selected masonry walls, compound structures, industrial premises, and commercial developments according to verified strength and quality specifications."
      },
      {
        title: "Autoclaved Aerated Concrete Blocks",
        description:
          "Manufactured through controlled aeration and high-pressure steam curing, Autoclaved Aerated Concrete blocks provide lightweight masonry alternatives for contemporary buildings. Their cellular structure contributes to reduced material density and thermal insulation characteristics for suitable wall construction applications."
      },
      {
        title: "Vibro Press Paving Blocks",
        description:
          "Vibration and compression manufacturing techniques help produce paving blocks with consistent shapes and compact material structures. These products support driveway construction, pedestrian pathways, parking areas, commercial compounds, and industrial surfaces when selected according to applicable load requirements."
      },
      {
        title: "Solid Burnt Clay Bricks",
        description:
          "Solid burnt clay bricks are manufactured by shaping prepared clay and firing dried units under controlled conditions. Their traditional composition supports various masonry applications, including residential walls, compound structures, architectural features, and conventional building construction projects."
      },
      {
        title: "Aerated Siporex Wall Blocks",
        description:
          "Aerated Siporex wall blocks provide lightweight construction material options for internal partitions and suitable external masonry applications. Factory-controlled production helps maintain dimensional consistency, supporting modern building designs that prioritise reduced dead load and thermal performance."
      },
      {
        title: "Precision Moulded Fly Ash Bricks",
        description:
          "Precision moulding helps achieve consistent brick shapes and dimensions during fly ash brick production. Uniform masonry units can support organised construction work, improved joint consistency, and efficient material utilisation when manufactured and installed according to appropriate quality requirements."
      },
      {
        title: "Concrete Interlocking Pavers",
        description:
          "Concrete interlocking pavers are manufactured in specialised moulds to create compatible shapes for outdoor surface installation. Different thicknesses, patterns, and material grades accommodate residential landscaping, commercial parking spaces, pedestrian movement, and suitable industrial paving applications."
      },
      {
        title: "Factory Produced AAC Partition Blocks",
        description:
          "Factory-produced AAC partition blocks offer lightweight masonry solutions for apartment interiors, office spaces, commercial buildings, and institutional developments. Controlled manufacturing processes help maintain dimensional accuracy and consistent material characteristics for efficient partition wall construction."
      }
    ],

    services: [
      {
        name: "Brick Manufacturers in Pune",
        description:
          "Explore brick manufacturing and construction material procurement options with Pune Brick Supplier. Product enquiries cover traditional clay bricks, fly ash bricks, cement bricks, aerated concrete blocks, and paving materials suitable for diverse residential, commercial, and industrial construction requirements."
      },
      {
        name: "Bricks Manufacturing Company Pune",
        description:
          "Connect with suitable brick manufacturing sources for construction projects requiring consistent masonry products and planned material procurement. Pune Brick Supplier assists customers with manufacturing-related product enquiries, available brick varieties, technical specifications, purchase quantities, and customised supply quotations."
      },
      {
        name: "Red Brick Manufacturers in Pune",
        description:
          "Discover traditionally manufactured red clay bricks for residential construction, commercial masonry, compound walls, and architectural developments. Evaluate firing quality, brick dimensions, compressive strength, surface condition, and water absorption characteristics before selecting suitable red bricks for your project."
      },
      {
        name: "Fly Ash Brick Manufacturers Pune",
        description:
          "Source manufactured fly ash bricks for construction projects requiring dimensionally consistent masonry units. Product selection involves reviewing raw material composition, manufacturing techniques, curing conditions, strength characteristics, and applicable construction specifications to identify suitable building material options."
      },
      {
        name: "Clay Brick Manufacturers Pune",
        description:
          "Enquire about manufactured clay bricks produced through clay preparation, moulding, drying, and kiln firing processes. These conventional masonry products support independent house construction, residential developments, commercial properties, boundary walls, and suitable architectural applications across Pune."
      },
      {
        name: "Cement Brick Manufacturers Pune",
        description:
          "Explore cement brick manufacturing sources offering masonry products made from suitable cementitious materials and aggregates. Compare brick dimensions, compaction quality, curing methods, strength requirements, and available production quantities according to residential, commercial, or industrial construction specifications."
      },
      {
        name: "AAC Block Manufacturers Pune",
        description:
          "Find manufactured AAC blocks for lightweight masonry construction in modern residential and commercial buildings. Autoclaved Aerated Concrete production involves controlled material mixing, aeration, cutting, and steam curing to achieve suitable block dimensions and consistent material characteristics."
      },
      {
        name: "Paving Block Manufacturers Pune",
        description:
          "Arrange manufactured paving block enquiries for driveways, parking facilities, garden pathways, commercial entrances, and industrial compounds. Explore available moulded patterns, surface finishes, block thicknesses, colour options, and material grades according to landscaping designs and anticipated traffic conditions."
      },
      {
        name: "Brick Manufacturing Factory Pune",
        description:
          "Understand factory-based brick procurement options by reviewing manufacturing processes, production capacity, material specifications, quality documentation, and available stock. Pune Brick Supplier assists construction customers with factory-related product enquiries and suitable building material sourcing arrangements."
      },
      {
        name: "Top Brick Manufacturers Pune",
        description:
          "Identify suitable brick manufacturers by comparing production consistency, material quality, technical specifications, order fulfilment capabilities, and commercial terms. Construction professionals can request relevant product information and quotations through Pune Brick Supplier before finalising their masonry material procurement."
      },
      {
        name: "Wholesale Brick Manufacturers Pune",
        description:
          "Explore manufacturer-linked wholesale brick procurement for extensive construction requirements. Quantity-based enquiries support residential townships, commercial developments, industrial buildings, construction contractors, and building material dealers requiring suitable masonry products, planned procurement schedules, and competitive bulk purchase quotations."
      },
      {
        name: "Brick Production Company Pune",
        description:
          "Evaluate brick production sources based on raw material selection, manufacturing technology, curing or firing methods, dimensional consistency, and finished product characteristics. Pune Brick Supplier helps customers explore suitable masonry material options according to specific construction project requirements."
      },
      {
        name: "Bricks Manufacturers in PCMC",
        description:
          "Discover manufacturer-related brick sourcing options for construction projects across Pimpri Chinchwad, Bhosari, Moshi, Chikhali, Talawade, and nearby industrial locations. Product enquiries support residential developments, factory construction, commercial buildings, warehouses, and individual property construction requirements."
      },
      {
        name: "Bricks Manufacturers in Chakan",
        description:
          "Meet industrial and residential construction requirements in Chakan through suitable brick manufacturing and material supply enquiries. Explore fly ash bricks, cement bricks, AAC blocks, and paving materials for manufacturing facilities, warehouses, industrial compounds, and housing developments."
      },
      {
        name: "Bricks Manufacturers in Wagholi",
        description:
          "Support growing residential and commercial construction requirements in Wagholi with suitable manufactured brick and block options. Builders and contractors can enquire about product specifications, bulk material quantities, manufacturer-related quotations, and construction site transportation arrangements."
      },
      {
        name: "Eco Friendly Brick Manufacturers Pune",
        description:
          "Explore masonry products manufactured using resource-efficient processes and suitable recycled industrial materials, including fly ash bricks. Environmental performance depends on raw material sourcing, manufacturing energy, transportation distances, product durability, and verified environmental characteristics of individual construction materials."
      },
      {
        name: "Construction Brick Manufacturers Pune",
        description:
          "Procure manufactured construction bricks according to masonry requirements, architectural designs, structural specifications, and project budgets. Pune Brick Supplier assists builders and contractors with product comparisons covering traditional clay bricks, cement bricks, fly ash bricks, and lightweight building blocks."
      },
      {
        name: "Direct Factory Bricks Pune",
        description:
          "Explore direct factory sourcing enquiries for construction bricks and masonry blocks in Pune. Compare manufacturer quotations, minimum order quantities, available product dimensions, loading arrangements, transportation expenses, and material specifications before confirming suitable factory-linked procurement options."
      },
      {
        name: "Brick Manufacturing Plant Pune",
        description:
          "Assess brick manufacturing plant capabilities through relevant information about production machinery, raw material processing, moulding techniques, curing facilities, and quality control procedures. Suitable production sources can support different masonry product requirements for residential and industrial construction projects."
      },
      {
        name: "Best Brick Manufacturing Company Pune",
        description:
          "Choose a suitable brick manufacturing company by evaluating production standards, material consistency, product testing information, procurement flexibility, and commercial reliability. Pune Brick Supplier assists customers with manufacturer-related enquiries and appropriate construction material sourcing based on project specifications."
      }
    ],

    tableData: [
      ["Brick Manufacturers in Pune"],
      ["Bricks Manufacturing Company Pune"],
      ["Red Brick Manufacturers in Pune"],
      ["Fly Ash Brick Manufacturers Pune"],
      ["Clay Brick Manufacturers Pune"],
      ["Cement Brick Manufacturers Pune"],
      ["AAC Block Manufacturers Pune"],
      ["Paving Block Manufacturers Pune"],
      ["Brick Manufacturing Factory Pune"],
      ["Top Brick Manufacturers Pune"],
      ["Wholesale Brick Manufacturers Pune"],
      ["Brick Production Company Pune"],
      ["Bricks Manufacturers in PCMC"],
      ["Bricks Manufacturers in Chakan"],
      ["Bricks Manufacturers in Wagholi"],
      ["Eco Friendly Brick Manufacturers Pune"],
      ["Construction Brick Manufacturers Pune"],
      ["Direct Factory Bricks Pune"],
      ["Brick Manufacturing Plant Pune"],
      ["Best Brick Manufacturing Company Pune"]
    ],

    whychoose: [
      {
        WhyChooseheading: "Manufacturer Linked Brick Procurement For Diverse Construction Requirements",
        WhyChoosedescription:
          "Pune Brick Supplier assists customers in exploring suitable manufacturing sources for different masonry products. Construction professionals can compare brick varieties, production characteristics, available dimensions, material specifications, and procurement conditions before selecting appropriate products for their building projects."
      },
      {
        WhyChooseheading: "Multiple Brick Manufacturing Technologies And Modern Masonry Product Options",
        WhyChoosedescription:
          "Explore construction materials produced through traditional kiln firing, hydraulic pressing, mechanical moulding, vibration compaction, and autoclaved curing techniques. Understanding manufacturing differences helps customers identify suitable masonry products according to structural requirements, architectural preferences, and construction methods."
      },
      {
        WhyChooseheading: "Focus On Raw Material Composition Brick Strength And Dimensional Consistency",
        WhyChoosedescription:
          "Effective masonry material selection begins with understanding raw material composition, production consistency, compressive strength, water absorption, and dimensional accuracy. Customers can request relevant product specifications and available testing information to evaluate suitability for their approved construction requirements."
      },
      {
        WhyChooseheading: "Factory Based Bulk Procurement And Quantity Specific Brick Manufacturing Quotations",
        WhyChoosedescription:
          "Organise extensive masonry material purchases through manufacturer-related bulk procurement enquiries. Builders and developers can discuss required quantities, production availability, order scheduling, factory loading conditions, transportation expenses, and customised commercial quotations according to their construction timelines."
      },
      {
        WhyChooseheading: "Resource Efficient Fly Ash Brick And Lightweight Aerated Block Alternatives",
        WhyChoosedescription:
          "Consider modern masonry products incorporating suitable industrial by-products and lightweight aerated concrete technologies. Fly ash bricks, AAC blocks, and Siporex blocks provide alternative construction material choices where resource utilisation, reduced masonry weight, and thermal performance are important considerations."
      },
      {
        WhyChooseheading: "Industrial Construction Material Sourcing For Manufacturing Units And Infrastructure Projects",
        WhyChoosedescription:
          "Address specialised masonry requirements for factory buildings, warehouses, industrial compounds, administrative facilities, and infrastructure developments. Pune Brick Supplier assists industrial customers with product selection enquiries, suitable material specifications, bulk procurement planning, and project-specific construction material quotations."
      },
      {
        WhyChooseheading: "Manufacturer Related Product Selection Assistance For Engineers Architects And Civil Contractors",
        WhyChoosedescription:
          "Make informed construction material decisions by comparing brick manufacturing methods, finished product characteristics, masonry applications, and installation requirements. Our enquiry assistance supports architects, civil engineers, contractors, and developers in identifying products aligned with their approved building specifications."
      },
      {
        WhyChooseheading: "Planned Brick Production Enquiries And Construction Material Procurement Scheduling",
        WhyChoosedescription:
          "Coordinate masonry material requirements with ongoing construction activities through advance manufacturer-related enquiries. Discuss estimated quantities, production lead times, available stock, transportation arrangements, and phased procurement schedules to support organised material purchasing and construction site management."
      }
    ]
  };


const faqData = [
    {
      question: "What products are offered by Brick Manufacturers in Pune?",
      answer: "Pune Brick Supplier handles enquiries for fly ash bricks, red clay bricks, cement bricks, AAC blocks, Siporex blocks, and paving blocks for diverse construction applications.",
    },
    {
      question: "How are fly ash bricks manufactured for building construction?",
      answer: "Fly ash bricks are generally produced using fly ash, cement or lime, sand, and water through controlled mixing, hydraulic compression, and curing processes.",
    },
    {
      question: "Purchasing construction bricks directly from manufacturers in Pune?",
      answer: "Factory-direct purchasing enquiries can help contractors explore competitive quotations, bulk quantities, consistent product specifications, and planned material deliveries.",
    },
    {
      question: "What quality parameters should brick manufacturing companies maintain?",
      answer: "Important manufacturing parameters include dimensional accuracy, compressive strength, water absorption, material consistency, and compliance with applicable construction standards.",
    },
    {
      question: "Are machine-made bricks suitable for multistorey buildings?",
      answer: "Machine-made bricks can provide uniform dimensions and consistent strength, subject to structural design requirements and approval from qualified construction engineers.",
    },
    {
      question: "Searching for brick manufacturers near Chakan and Wagholi?",
      answer: "Manufacturing and supply enquiries can cover Chakan, Wagholi, Ranjangaon, Talegaon, Pirangut, Bhosari, and other developing industrial locations around Pune.",
    },
    {
      question: "Can manufacturers fulfil large-volume brick production requirements?",
      answer: "Bulk production enquiries depend on manufacturing capacity, raw material availability, product specifications, required quantities, and project completion schedules.",
    },
    {
      question: "Why are AAC blocks preferred in contemporary construction projects?",
      answer: "AAC blocks offer lightweight construction, thermal insulation, dimensional consistency, and potentially faster masonry installation compared with conventional brickwork.",
    },
    {
      question: "Does brick manufacturing influence the final construction cost?",
      answer: "Manufacturing methods influence brick strength, dimensions, breakage rates, material pricing, mortar consumption, and overall masonry expenses.",
    },
    {
      question: "What details are needed for a factory-direct brick quotation?",
      answer: "Pune Brick Supplier requires information about brick specifications, estimated order volume, construction location, quality requirements, and preferred delivery timelines.",
    },
  ];

  const testimonials = [
    {
      id: 1,
      name: "Mr. Nilesh Bhosale",
      feedback: "Consistent brick dimensions were essential for our industrial construction project. Pune Brick Supplier provided useful guidance regarding manufactured brick varieties and bulk procurement.",
      rating: 5,
    },
    {
      id: 2,
      name: "Mr. Sagar Kulkarni",
      feedback: "While planning a residential development, we explored fly ash bricks and AAC blocks. The manufacturing specifications and material selection guidance helped simplify our purchasing decisions.",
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
  "name": "Brick Manufacturers in Pune",
  "image": "https://www.punebricksupplier.com/assets/images/brick-manufacturers-in-pune.webp",
  "description": "Meet your construction material requirements with Pune Bricks Suppliers, catering to builders, developers and civil contractors across Pune. Our bulk masonry material supply for housing developments and infrastructure projects includes Fly Ash Bricks, Clay Bricks, Red Clay Bricks, Cement Bricks, AAC Blocks, Siporex Blocks and Paving Blocks. Customers can enquire about brick dimensions, material specifications, manufacturing sources, wholesale rates and bulk order requirements for residential buildings, commercial complexes and industrial construction projects.",
  "brand": {
    "@type": "Brand",
    "name": "Pune Bricks Suppliers"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "19476"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://www.punebricksupplier.com/brick-manufacturers-in-pune"
  }
};





  return (
    <div>



<Helmet>
  <title>Brick Manufacturers in Pune | Bulk Masonry Material Supply for Housing Developments and Infrastructure Projects | +91 9075153184</title>

  <meta
    name="description"
    content="Looking for Brick Manufacturers in Pune? Contact Pune Bricks Suppliers for Fly Ash Bricks, Clay Bricks, Cement Bricks and bulk construction materials. Call +91 9075153184."
  />

  <meta
    name="keywords"
    content="Brick Manufacturers in Pune, Bricks Manufacturing Company Pune, Fly Ash Bricks Manufacturers Pune, Red Brick Manufacturers Pune, Cement Bricks Manufacturers Pune, Brick Factory in Pune, Bulk Masonry Material Suppliers Pune"
  />

  <link
    rel="canonical"
    href="https://www.punebricksupplier.com/brick-manufacturers-in-pune"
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
              <img src='/images/keyword/2.jpg' alt='img' className='img-fluid' />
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

export default Brickmanufacturedinpune;