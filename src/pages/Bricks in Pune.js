// import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Brickinpune() {

const cardData = {
    keyword: "Bricks in Pune",

    headingDescription:
      "Find the right bricks in Pune for your upcoming construction project with Pune Brick Supplier. Whether you are building a new home, developing a commercial property, constructing an industrial facility, or upgrading outdoor spaces, explore suitable masonry materials within your project budget. Our product range includes Red Clay Bricks, Fly Ash Bricks, Clay Bricks, Cement Bricks, AAC Blocks, Siporex Blocks, and Paving Blocks. Compare brick prices, product dimensions, material characteristics, and bulk purchase options according to your construction plans. Customers across Pune and Pimpri Chinchwad can enquire about product availability, quantity-based quotations, and construction site delivery arrangements.",

    topPlaces: [
      {
        title: "Red Bricks For House Construction",
        description:
          "Build traditional residential masonry walls with suitable red bricks for independent houses, bungalows, and property extensions. Their familiar appearance and versatile construction applications make them a popular material choice for conventional house construction and architectural masonry work."
      },
      {
        title: "Economical Fly Ash Building Bricks",
        description:
          "Explore economical fly ash bricks for budget-conscious residential and commercial construction projects. Consistent brick dimensions and relatively smooth surfaces can help optimise masonry installation and finishing requirements when appropriate material grades and construction techniques are selected."
      },
      {
        title: "Natural Clay Masonry Bricks",
        description:
          "Natural clay masonry bricks provide conventional building material options for residential properties, commercial structures, and renovation projects. Compare available sizes, firing characteristics, compressive strength, and water absorption properties according to the intended masonry application and construction specifications."
      },
      {
        title: "Solid Cement Construction Bricks",
        description:
          "Consider solid cement construction bricks for suitable masonry walls, commercial buildings, industrial facilities, and boundary structures. Their cement-based composition offers an alternative to traditional clay products, depending on material quality, strength requirements, and approved structural designs."
      },
      {
        title: "AAC Blocks For Modern Apartments",
        description:
          "Support contemporary apartment construction with lightweight AAC blocks suitable for various wall and partition applications. Their cellular concrete structure helps reduce masonry dead load while offering thermal insulation characteristics according to block specifications and approved building designs."
      },
      {
        title: "Siporex Blocks For Interior Walls",
        description:
          "Explore Siporex blocks for internal masonry walls in residential flats, office buildings, commercial premises, and institutional developments. Suitable block dimensions and lightweight material characteristics support efficient handling and flexible interior layouts according to architectural and engineering requirements."
      },
      {
        title: "Colourful Residential Paving Blocks",
        description:
          "Improve the appearance of residential outdoor areas with colourful paving blocks for garden paths, bungalow entrances, courtyards, and society compounds. Select suitable patterns, surface textures, block thicknesses, and colour combinations according to landscaping preferences and expected usage."
      },
      {
        title: "Exposed Red Clay Bricks",
        description:
          "Introduce traditional architectural character through suitable exposed red clay bricks for selected wall designs, decorative elevations, and interior features. Appropriate brick selection, weather resistance, joint finishing, and installation techniques contribute to the appearance and performance of exposed masonry."
      },
      {
        title: "Heavy Duty Driveway Paving Blocks",
        description:
          "Develop functional driveway surfaces with paving blocks selected according to vehicle movement and anticipated traffic loads. Suitable block thickness, material strength, surface drainage, and foundation preparation are essential considerations for residential entrances, commercial driveways, and parking spaces."
      },
      {
        title: "Fly Ash Bricks For Boundary Walls",
        description:
          "Construct property boundaries and compound walls using fly ash bricks suited to approved masonry specifications. Compare brick dimensions, strength characteristics, environmental exposure requirements, and estimated material quantities before purchasing bricks for residential, commercial, or industrial boundary construction."
      }
    ],

    services: [
      {
        name: "Bricks in Pune",
        description:
          "Discover a variety of construction bricks and building blocks with Pune Brick Supplier. Product enquiries cover traditional red bricks, fly ash bricks, clay bricks, cement bricks, AAC blocks, Siporex blocks, and paving materials for different construction applications."
      },
      {
        name: "Buy Bricks in Pune",
        description:
          "Purchase suitable bricks for your residential, commercial, or industrial construction requirements by comparing available product categories and material specifications. Share your estimated brick quantity, preferred dimensions, construction address, and purchasing schedule to receive a customised material quotation."
      },
      {
        name: "Bricks Price in Pune",
        description:
          "Understand brick prices in Pune by considering material composition, brick dimensions, product grade, order quantity, and transportation expenses. Pune Brick Supplier assists customers with current price enquiries and project-specific quotations for different masonry bricks and construction blocks."
      },
      {
        name: "Red Bricks in Pune",
        description:
          "Choose traditional red bricks for conventional building construction, residential masonry, property extensions, and compound walls. Enquire about available red brick dimensions, firing quality, strength characteristics, purchase quantities, and material pricing according to your specific construction requirements."
      },
      {
        name: "Clay Bricks in Pune",
        description:
          "Explore clay bricks for residential houses, commercial structures, renovation projects, and traditional masonry applications. Suitable product selection involves evaluating brick shape, surface condition, material strength, water absorption, and construction requirements before confirming the necessary purchase quantity."
      },
      {
        name: "Fly Ash Bricks in Pune",
        description:
          "Consider fly ash bricks for contemporary masonry projects requiring consistent brick shapes and dimensions. These construction materials offer alternatives to conventional clay bricks for residential apartments, commercial buildings, industrial structures, and suitable wall construction applications across Pune."
      },
      {
        name: "Cement Bricks in Pune",
        description:
          "Discover cement bricks for various construction requirements, including masonry walls, industrial buildings, commercial properties, and boundary structures. Compare available product sizes, material grades, strength specifications, purchase rates, and required quantities before arranging cement brick procurement."
      },
      {
        name: "AAC Blocks in Pune",
        description:
          "Reduce masonry weight in suitable building applications with Autoclaved Aerated Concrete blocks. Pune Brick Supplier assists customers with AAC block enquiries for residential towers, commercial developments, office partitions, and modern construction projects requiring lightweight masonry material options."
      },
      {
        name: "Siporex Blocks in Pune",
        description:
          "Explore lightweight Siporex blocks for modern residential and commercial wall construction. Customers can enquire about suitable block thicknesses, dimensions, material characteristics, estimated quantities, and purchasing costs according to approved architectural layouts and project-specific masonry requirements."
      },
      {
        name: "Paving Blocks in Pune",
        description:
          "Create attractive outdoor surfaces with paving blocks for residential gardens, commercial entrances, parking areas, pedestrian pathways, and industrial compounds. Explore different paving patterns, colours, thicknesses, and material specifications according to landscaping designs and anticipated traffic conditions."
      },
      {
        name: "Construction Bricks Pune",
        description:
          "Select appropriate construction bricks for new buildings, property renovations, masonry walls, commercial developments, and infrastructure projects. Pune Brick Supplier provides product enquiries covering conventional clay bricks, fly ash bricks, cement bricks, and lightweight construction block alternatives."
      },
      {
        name: "Building Bricks Pune",
        description:
          "Meet essential building construction requirements with suitable masonry bricks selected according to architectural plans and structural specifications. Explore different brick materials, available dimensions, wall construction applications, estimated quantities, and purchasing quotations for residential and commercial developments."
      },
      {
        name: "Wholesale Bricks Pune",
        description:
          "Purchase construction bricks in larger quantities through wholesale material enquiries for housing schemes, commercial complexes, factories, and infrastructure developments. Compare volume-based quotations, product availability, transportation arrangements, and procurement schedules according to your ongoing construction material requirements."
      },
      {
        name: "Cheap Bricks in Pune",
        description:
          "Explore budget-friendly brick options by comparing unit prices, material characteristics, purchase quantities, transportation costs, and overall masonry expenses. Affordable construction material selection should also consider essential strength requirements, dimensional consistency, and suitability for the intended building application."
      },
      {
        name: "Bricks for House Construction Pune",
        description:
          "Choose suitable bricks for independent houses, bungalows, residential extensions, and apartment construction projects. Pune Brick Supplier assists homeowners and contractors with traditional clay brick, fly ash brick, cement brick, and lightweight block enquiries according to approved building plans."
      },
      {
        name: "Bricks Available Near Me Pune",
        description:
          "Looking for bricks available near your construction site in Pune? Share your location, preferred masonry material, required quantity, and purchasing timeline to enquire about suitable product availability, construction material sourcing options, and site-specific transportation arrangements."
      },
      {
        name: "Bricks Online Pune",
        description:
          "Explore convenient online brick purchasing enquiries without spending unnecessary time visiting multiple material suppliers. Provide your required brick category, dimensions, estimated quantity, project location, and contact details to request product information and personalised construction material quotations."
      },
      {
        name: "1000 Bricks Price Pune",
        description:
          "Calculate the estimated cost of purchasing 1000 bricks by comparing the selected brick category, applicable unit price, product dimensions, and transportation charges. Request a quantity-specific quotation from Pune Brick Supplier for your preferred masonry material and delivery location."
      },
      {
        name: "Best Quality Bricks Pune",
        description:
          "Identify suitable quality bricks by reviewing compressive strength, dimensional accuracy, water absorption, visible defects, and relevant product testing information. Appropriate material selection helps ensure masonry products meet approved construction specifications and intended residential, commercial, or industrial applications."
      },
      {
        name: "Bricks with Delivery in Pune",
        description:
          "Arrange brick purchasing and construction site delivery enquiries according to your project schedule. Discuss the selected material category, order quantity, site address, vehicle accessibility, unloading requirements, and transportation expenses before confirming suitable construction material supply arrangements."
      }
    ],

    tableData: [
      ["Bricks in Pune"],
      ["Buy Bricks in Pune"],
      ["Bricks Price in Pune"],
      ["Red Bricks in Pune"],
      ["Clay Bricks in Pune"],
      ["Fly Ash Bricks in Pune"],
      ["Cement Bricks in Pune"],
      ["AAC Blocks in Pune"],
      ["Siporex Blocks in Pune"],
      ["Paving Blocks in Pune"],
      ["Construction Bricks Pune"],
      ["Building Bricks Pune"],
      ["Wholesale Bricks Pune"],
      ["Cheap Bricks in Pune"],
      ["Bricks for House Construction Pune"],
      ["Bricks Available Near Me Pune"],
      ["Bricks Online Pune"],
      ["1000 Bricks Price Pune"],
      ["Best Quality Bricks Pune"],
      ["Bricks with Delivery in Pune"]
    ],

    whychoose: [
      {
        WhyChooseheading: "Buy Suitable Bricks In Pune According To Your Building Construction Plans",
        WhyChoosedescription:
          "Every construction project has different masonry requirements depending on wall designs, building dimensions, structural specifications, and material budgets. Pune Brick Supplier helps customers explore suitable brick and block categories for independent houses, commercial buildings, and industrial developments."
      },
      {
        WhyChooseheading: "Quantity Based Brick Price Enquiries For 1000 Bricks And Larger Construction Orders",
        WhyChoosedescription:
          "Estimate construction material expenses through quotations based on your required brick quantity. Whether purchasing 1000 bricks for smaller masonry work or arranging extensive building material procurement, compare applicable unit prices, transportation costs, and total purchasing expenses."
      },
      {
        WhyChooseheading: "Traditional Red Clay Bricks And Economical Fly Ash Bricks For House Construction",
        WhyChoosedescription:
          "Explore conventional red clay bricks and modern fly ash brick alternatives according to residential construction requirements. Compare material characteristics, masonry applications, dimensional consistency, finishing requirements, and purchasing costs to select suitable bricks for your approved house construction plans."
      },
      {
        WhyChooseheading: "Lightweight Building Blocks For Space Efficient Residential And Commercial Wall Designs",
        WhyChoosedescription:
          "Discover AAC and Siporex block options for contemporary masonry construction where reduced wall weight and thermal performance are important considerations. Suitable block dimensions and installation methods support various apartment layouts, commercial interiors, and modern partition wall requirements."
      },
      {
        WhyChooseheading: "Practical Paving Block Solutions For Attractive Gardens Driveways And Parking Areas",
        WhyChoosedescription:
          "Complete outdoor development projects with suitable paving materials selected according to landscape designs and expected surface usage. Explore decorative residential pavers, interlocking patterns, driveway paving blocks, and commercial surface options with appropriate thickness and material specifications."
      },
      {
        WhyChooseheading: "Budget Conscious Brick Purchasing Without Overlooking Essential Construction Specifications",
        WhyChoosedescription:
          "Compare the overall cost of different masonry products by considering purchase prices, material quantities, transportation expenses, installation requirements, and finishing costs. Pune Brick Supplier assists customers in exploring economical construction material choices aligned with approved project specifications."
      },
      {
        WhyChooseheading: "Construction Material Availability Enquiries For Different Stages Of Building Development",
        WhyChoosedescription:
          "Plan brick and block requirements according to your ongoing construction progress, from initial masonry work to boundary walls and outdoor paving. Advance availability enquiries help organise material quantities, purchasing schedules, storage arrangements, and construction site requirements."
      },
      {
        WhyChooseheading: "Convenient Online Brick Price Enquiries And Location Specific Delivery Quotations In Pune",
        WhyChoosedescription:
          "Request personalised brick quotations by sharing your preferred product category, required quantity, construction site address, and expected delivery date. Pune Brick Supplier assists customers with purchasing information, material availability enquiries, and suitable transportation arrangements across Pune and surrounding areas."
      }
    ]
  };


const faqData = [
    {
      question: "Which types of Bricks in Pune are suitable for building construction?",
      answer: "Pune Brick Supplier offers product enquiries for fly ash bricks, clay bricks, red clay bricks, cement bricks, AAC blocks, Siporex blocks, and paving blocks.",
    },
    {
      question: "What is the difference between red clay bricks and cement bricks?",
      answer: "Red clay bricks are manufactured using natural clay and kiln firing, while cement bricks are produced using cement, aggregates, compression, and controlled curing.",
    },
    {
      question: "Constructing a bungalow in Pune and need durable bricks?",
      answer: "Red clay bricks, fly ash bricks, and cement bricks can be considered according to wall specifications, strength requirements, and construction design.",
    },
    {
      question: "How many bricks are required for a construction project?",
      answer: "The required quantity depends on wall length, height, thickness, brick dimensions, mortar joints, and allowances for material wastage.",
    },
    {
      question: "Are lightweight construction blocks available in Pune?",
      answer: "AAC blocks and Siporex blocks are lightweight masonry options that can reduce structural dead loads and provide thermal insulation benefits.",
    },
    {
      question: "Where can construction bricks be delivered around Pune district?",
      answer: "Delivery enquiries include Mulshi, Maval, Haveli, Shirur, Khed, Purandar, Daund, and other developing locations throughout Pune district.",
    },
    {
      question: "Does the size of a brick affect masonry expenses?",
      answer: "Larger and dimensionally consistent bricks can reduce the number of masonry joints, potentially lowering mortar consumption and installation time.",
    },
    {
      question: "Considering paving blocks for residential outdoor spaces?",
      answer: "Paving blocks are suitable for bungalow entrances, parking areas, garden walkways, society premises, and outdoor landscaping applications.",
    },
    {
      question: "When should construction bricks be ordered for a new project?",
      answer: "Advance material planning helps coordinate brick availability, transportation arrangements, site storage, and scheduled masonry activities.",
    },
    {
      question: "How do I purchase quality bricks at competitive prices in Pune?",
      answer: "Connect with Pune Brick Supplier to discuss material grades, product dimensions, quantity requirements, bulk pricing, and construction site delivery options.",
    },
  ];

  const testimonials = [
    {
      id: 1,
      name: "Mr. Abhijit More",
      feedback: "Selecting bricks for our bungalow construction was easier with the material information provided by Pune Brick Supplier. We explored suitable options within our project budget.",
      rating: 5,
    },
    {
      id: 2,
      name: "Mrs. Manisha Pawar",
      feedback: "Our property renovation required cement bricks and outdoor paving blocks. The product specifications and quantity guidance helped us plan our purchases efficiently.",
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
  "name": "Bricks in Pune",
  "image": "https://www.punebricksupplier.com/assets/images/bricks-in-pune.webp",
  "description": "Choose suitable Bricks in Pune from Pune Bricks Suppliers for your residential, commercial and industrial construction requirements. Our affordable construction material solutions for brickwork, wall partitions and outdoor paving include Red Clay Bricks, Fly Ash Bricks, AAC Blocks, Cement Bricks, Clay Bricks, Siporex Blocks and Paving Blocks. Homeowners, builders and contractors can compare brick types, dimensions, material specifications and purchase rates according to project requirements. Enquire about bulk orders and construction site delivery across Pune and PCMC.",
  "brand": {
    "@type": "Brand",
    "name": "Pune Bricks Suppliers"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "20964"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://www.punebricksupplier.com/bricks-in-pune"
  }
};





  return (
    <div>


<Helmet>
  <title>Bricks in Pune | Affordable Construction Materials for Brickwork, Wall Partitions and Outdoor Paving | +91 9075153184</title>

  <meta
    name="description"
    content="Buy Bricks in Pune from Pune Bricks Suppliers. Enquire about Red Bricks, Fly Ash Bricks, Cement Bricks, AAC Blocks and wholesale prices. Call +91 9075153184."
  />

  <meta
    name="keywords"
    content="Bricks in Pune, Buy Bricks in Pune, Bricks Price in Pune, Red Bricks in Pune, Clay Bricks in Pune, Fly Ash Bricks in Pune, Cement Bricks in Pune, AAC Blocks in Pune, Siporex Blocks in Pune"
  />

  <link
    rel="canonical"
    href="https://www.punebricksupplier.com/bricks-in-pune"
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
              <img src='/images/keyword/4.jpg' alt='img' className='img-fluid' />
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

export default Brickinpune;