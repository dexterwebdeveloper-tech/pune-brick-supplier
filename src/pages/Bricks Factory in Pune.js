// import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Brickfactoryinpune() {

const cardData = {
    keyword: "Bricks Factory in Pune",

    headingDescription:
      "Explore factory-linked brick sourcing and manufacturing enquiries with Pune Brick Supplier for residential, commercial, and industrial construction projects. Our product range includes Fly Ash Bricks, Clay Bricks, Red Clay Bricks, Cement Bricks, AAC Blocks, Siporex Blocks, and Paving Blocks manufactured through different production techniques. Customers can enquire about factory prices, manufacturing processes, production capacity, material specifications, and bulk purchasing arrangements. Whether sourcing bricks for projects in Chakan, Shirur, Wagholi, Haveli, or other locations across Pune district, we assist builders, contractors, developers, and material dealers with factory-related procurement enquiries, customised quotations, and construction material transportation planning.",

    topPlaces: [
      {
        title: "Hydraulically Moulded Fly Ash Bricks",
        description:
          "Hydraulically moulded fly ash bricks are produced by compressing prepared mixtures of fly ash, binding materials, and suitable aggregates. Controlled moulding and curing processes help achieve consistent brick dimensions and material characteristics for various approved masonry construction applications."
      },
      {
        title: "Kiln Baked Red Construction Bricks",
        description:
          "Kiln-baked red construction bricks undergo clay preparation, shaping, drying, and controlled firing. Manufacturing conditions influence their colour, strength, surface characteristics, and water absorption, making production quality an important consideration when purchasing traditional masonry materials directly from factory sources."
      },
      {
        title: "Machine Compacted Cement Building Bricks",
        description:
          "Machine-compacted cement building bricks are manufactured using suitable cement-based mixtures, aggregates, and controlled compression techniques. Proper curing and material preparation contribute to finished brick characteristics for approved residential, commercial, industrial, and compound wall construction requirements."
      },
      {
        title: "Autoclave Cured AAC Masonry Units",
        description:
          "Autoclave-cured AAC masonry units are produced through controlled aeration, cutting, and high-pressure steam curing. Their cellular concrete composition provides lightweight construction characteristics and thermal insulation properties for suitable modern residential, commercial, and institutional building applications."
      },
      {
        title: "Vibration Moulded Concrete Pavers",
        description:
          "Vibration-moulded concrete pavers are manufactured using specialised moulds and controlled compaction to achieve suitable shapes and material density. Different production designs accommodate residential pathways, commercial parking spaces, industrial compounds, and decorative outdoor surface development requirements."
      },
      {
        title: "Precision Sized Siporex Building Blocks",
        description:
          "Precision-sized Siporex building blocks offer lightweight masonry alternatives produced through controlled aerated concrete manufacturing processes. Consistent block dimensions and suitable material characteristics support organised wall construction, internal partition installation, and contemporary building layouts according to approved specifications."
      },
      {
        title: "Extruded Clay Construction Bricks",
        description:
          "Extruded clay construction bricks can be manufactured by passing prepared clay through a shaped die before cutting, drying, and firing. This production method supports consistent brick geometry for suitable conventional masonry, architectural construction, and residential building applications."
      },
      {
        title: "Factory Moulded Colour Paving Blocks",
        description:
          "Factory-moulded colour paving blocks combine suitable concrete mixtures, pigments, and mould designs to create decorative outdoor surface products. Explore manufacturing finishes, colour consistency, block thicknesses, and material grades for landscaped gardens, commercial entrances, and residential compounds."
      },
      {
        title: "Controlled Curing Fly Ash Masonry Products",
        description:
          "Controlled curing plays an important role in developing the strength and finished characteristics of fly ash masonry products. Evaluate manufacturing methods, curing conditions, dimensional tolerances, and available testing information before purchasing bricks for extensive construction material requirements."
      },
      {
        title: "Factory Cut AAC Partition Wall Units",
        description:
          "Factory-cut AAC partition wall units are produced in specified dimensions for suitable internal masonry applications. Their lightweight composition and controlled cutting processes support accurate wall layouts, convenient material handling, and modern residential or commercial interior construction requirements."
      }
    ],

    services: [
      {
        name: "Bricks Factory in Pune",
        description:
          "Pune Brick Supplier assists customers with factory-linked brick procurement enquiries for different construction requirements. Explore manufacturing processes, finished product specifications, available brick categories, production quantities, factory quotations, and transportation arrangements for residential, commercial, and industrial developments."
      },
      {
        name: "Brick Manufacturing Factory Pune",
        description:
          "Understand brick manufacturing factory operations through enquiries about raw material preparation, production machinery, moulding methods, firing or curing processes, and finished product characteristics. Compare suitable manufacturing sources according to approved construction specifications and estimated procurement requirements."
      },
      {
        name: "Red Brick Factory Pune",
        description:
          "Explore red brick factory sourcing options for traditional masonry construction and architectural building applications. Review clay preparation methods, kiln firing conditions, finished brick dimensions, material strength, available production quantities, and factory-linked purchasing quotations before arranging procurement."
      },
      {
        name: "Fly Ash Bricks Factory Pune",
        description:
          "Discover fly ash brick manufacturing sources using suitable industrial by-products, binding materials, and mechanical moulding techniques. Factory-related enquiries cover material composition, production capacity, curing methods, finished brick specifications, bulk order quantities, and construction material purchasing arrangements."
      },
      {
        name: "Clay Brick Factory Pune",
        description:
          "Source conventional clay bricks through factory-related procurement enquiries covering raw clay preparation, shaping, drying, and firing processes. Customers can compare finished product characteristics, available brick dimensions, production quantities, and purchasing quotations according to traditional masonry construction requirements."
      },
      {
        name: "Cement Bricks Factory Pune",
        description:
          "Arrange cement brick factory enquiries for masonry products manufactured using suitable cementitious mixtures, aggregates, and compression techniques. Evaluate material composition, production consistency, curing conditions, strength specifications, available quantities, and factory-linked quotations for approved construction applications."
      },
      {
        name: "AAC Blocks Factory Pune",
        description:
          "Explore AAC block factory sourcing arrangements for lightweight masonry construction products manufactured through aeration and autoclaved curing. Discuss block dimensions, density characteristics, production availability, strength specifications, minimum order quantities, and transportation requirements according to modern building designs."
      },
      {
        name: "Siporex Blocks Factory Pune",
        description:
          "Discover Siporex block manufacturing-related enquiries for residential, commercial, and institutional wall construction requirements. Compare available block thicknesses, manufacturer specifications, production characteristics, estimated material quantities, factory quotations, and suitable procurement arrangements for approved lightweight masonry applications."
      },
      {
        name: "Paving Blocks Factory Pune",
        description:
          "Explore paving block factory enquiries for manufactured concrete pavers used in landscaping, parking areas, pedestrian pathways, and industrial compounds. Compare mould designs, production finishes, colour options, material grades, block thicknesses, and quantity-based purchasing quotations."
      },
      {
        name: "Brick Production Plant Pune",
        description:
          "Evaluate brick production plant capabilities by reviewing manufacturing equipment, raw material processing, production techniques, curing facilities, and quality control procedures. Suitable production sources can support different masonry product specifications, construction quantities, and planned procurement schedules."
      },
      {
        name: "Brick Kiln in Pune",
        description:
          "Discover kiln-fired brick sourcing options for conventional red clay masonry products. Consider clay composition, drying methods, firing conditions, finished brick quality, applicable environmental compliance, and production availability when evaluating traditional brick manufacturing sources for construction projects."
      },
      {
        name: "Brick Factory Near Me Pune",
        description:
          "Explore brick factory sourcing options serving your construction location in Pune. Share your project address, preferred brick category, estimated quantity, and purchasing schedule to compare suitable factory-linked procurement arrangements, material availability, and transportation expenses."
      },
      {
        name: "Bricks Factory in Chakan",
        description:
          "Arrange factory-related brick procurement enquiries for industrial facilities, warehouses, residential developments, and commercial projects in Chakan. Explore suitable manufactured masonry products, bulk quantities, production availability, material specifications, and transportation quotations according to construction requirements."
      },
      {
        name: "Bricks Factory in Shirur",
        description:
          "Meet building material requirements in Shirur through suitable brick factory sourcing enquiries for residential properties, industrial establishments, and commercial developments. Discuss available brick varieties, manufacturing specifications, required quantities, purchasing quotations, and construction site transportation arrangements."
      },
      {
        name: "Bricks Factory in Wagholi",
        description:
          "Support growing residential and commercial construction activities in Wagholi with factory-linked brick procurement options. Builders and contractors can enquire about manufactured brick categories, lightweight masonry blocks, bulk purchasing requirements, production availability, and location-specific supply quotations."
      },
      {
        name: "Bricks Factory in Haveli",
        description:
          "Explore brick manufacturing and procurement enquiries for construction projects across Haveli taluka and surrounding Pune areas. Product options cover traditional clay bricks, fly ash bricks, cement bricks, aerated concrete blocks, and paving materials according to project specifications."
      },
      {
        name: "Brick Factory in Pune District",
        description:
          "Discover suitable brick manufacturing sources serving construction developments across Pune district. Compare production methods, finished material specifications, available quantities, factory-linked prices, and transportation distances to identify appropriate procurement arrangements for residential, commercial, and industrial building projects."
      },
      {
        name: "Factory Direct Bricks Pune",
        description:
          "Explore factory-direct brick purchasing enquiries to evaluate manufacturing-linked prices and available production quantities. Discuss minimum order requirements, product specifications, loading arrangements, transportation responsibilities, and applicable commercial conditions before selecting suitable construction material procurement options."
      },
      {
        name: "Brick Factory Price Pune",
        description:
          "Request brick factory price quotations according to your preferred masonry product, required dimensions, material grade, and purchase quantity. Compare manufacturing-linked unit prices, loading charges, applicable taxes, and transportation expenses to estimate total construction material procurement costs."
      },
      {
        name: "Brick Manufacturing Factory Tour Pune",
        description:
          "Enquire about the possibility of visiting a brick manufacturing facility to understand raw material preparation, moulding, firing, curing, and finished product handling. Factory visits require manufacturer permission, prior scheduling, and compliance with applicable workplace safety requirements."
      }
    ],

    tableData: [
      ["Bricks Factory in Pune"],
      ["Brick Manufacturing Factory Pune"],
      ["Red Brick Factory Pune"],
      ["Fly Ash Bricks Factory Pune"],
      ["Clay Brick Factory Pune"],
      ["Cement Bricks Factory Pune"],
      ["AAC Blocks Factory Pune"],
      ["Siporex Blocks Factory Pune"],
      ["Paving Blocks Factory Pune"],
      ["Brick Production Plant Pune"],
      ["Brick Kiln in Pune"],
      ["Brick Factory Near Me Pune"],
      ["Bricks Factory in Chakan"],
      ["Bricks Factory in Shirur"],
      ["Bricks Factory in Wagholi"],
      ["Bricks Factory in Haveli"],
      ["Brick Factory in Pune District"],
      ["Factory Direct Bricks Pune"],
      ["Brick Factory Price Pune"],
      ["Brick Manufacturing Factory Tour Pune"]
    ],

    whychoose: [
      {
        WhyChooseheading: "Factory Oriented Brick Procurement With Detailed Manufacturing Process Information",
        WhyChoosedescription:
          "Understand the manufacturing characteristics of different masonry products before confirming construction material purchases. Pune Brick Supplier assists customers with production-related enquiries covering raw material preparation, moulding techniques, firing processes, curing methods, and finished brick specifications."
      },
      {
        WhyChooseheading: "Production Batch Quality Assessment And Finished Brick Specification Comparisons",
        WhyChoosedescription:
          "Evaluate manufactured bricks by reviewing batch consistency, dimensional tolerances, surface conditions, compressive strength, and available quality testing documentation. Relevant production information helps builders and contractors select suitable masonry products according to approved construction specifications and project requirements."
      },
      {
        WhyChooseheading: "Factory Direct Purchasing Enquiries With Detailed Material Cost Breakdowns",
        WhyChoosedescription:
          "Understand factory-linked purchasing expenses through quotations covering brick unit prices, minimum order quantities, loading charges, applicable taxes, and transportation costs. Detailed commercial comparisons help construction professionals evaluate suitable manufacturing sources and manage overall building material procurement budgets."
      },
      {
        WhyChooseheading: "Manufacturing Source Enquiries Across Chakan Shirur Wagholi Haveli And Pune District",
        WhyChoosedescription:
          "Explore brick factory sourcing options for construction projects across Pune district and its major development corridors. Location-specific manufacturing enquiries help customers compare production availability, suitable masonry products, transportation distances, procurement expenses, and construction site supply arrangements."
      },
      {
        WhyChooseheading: "Advance Production Capacity Discussions For Continuous Large Scale Brick Requirements",
        WhyChoosedescription:
          "Coordinate extensive brick requirements by discussing manufacturing capacity, production lead times, finished stock availability, and anticipated material consumption. Advance production planning helps builders and developers organise phased purchasing arrangements according to construction milestones and ongoing masonry activities."
      },
      {
        WhyChooseheading: "Traditional Brick Kiln And Modern Automated Manufacturing Product Comparisons",
        WhyChoosedescription:
          "Explore differences between traditional kiln-fired clay bricks and mechanically manufactured fly ash bricks, cement bricks, aerated concrete blocks, and paving products. Manufacturing-based comparisons help customers understand material characteristics, production methods, purchasing options, and suitable construction applications."
      },
      {
        WhyChooseheading: "Factory Visit Enquiries For Understanding Brick Production And Material Quality Procedures",
        WhyChoosedescription:
          "Customers interested in understanding brick manufacturing can enquire about possible factory visits, production demonstrations, and quality assessment procedures. Any manufacturing facility visit depends on prior approval, operational schedules, visitor permissions, and compliance with applicable industrial safety guidelines."
      },
      {
        WhyChooseheading: "Finished Brick Batch Availability And Factory Dispatch Scheduling For Construction Projects",
        WhyChoosedescription:
          "Organise factory-linked brick purchases by discussing finished product availability, batch readiness, curing completion, loading schedules, and transportation requirements. Coordinated dispatch enquiries help construction professionals plan material procurement according to site readiness, storage capacity, and ongoing building activities."
      }
    ]
  };


const faqData = [
    {
      question: "What are the advantages of purchasing from a Bricks Factory in Pune?",
      answer: "Factory-direct brick purchasing can provide bulk pricing opportunities, consistent material specifications, production-level quality checks, and coordinated supply arrangements.",
    },
    {
      question: "How are construction bricks produced in modern manufacturing factories?",
      answer: "Brick production involves raw material preparation, controlled mixing, moulding or compression, and suitable firing or curing methods depending on the product category.",
    },
    {
      question: "Interested in buying fly ash bricks directly from a manufacturing unit?",
      answer: "Pune Brick Supplier handles fly ash brick enquiries based on required dimensions, strength specifications, purchase quantities, and construction schedules.",
    },
    {
      question: "Which brick products can be sourced through factory supply channels?",
      answer: "Customers can enquire about red clay bricks, clay bricks, fly ash bricks, cement bricks, paving blocks, AAC blocks, and Siporex blocks.",
    },
    {
      question: "Does automated brick manufacturing improve product consistency?",
      answer: "Controlled manufacturing processes can improve dimensional accuracy, material uniformity, production efficiency, and consistency between individual brick batches.",
    },
    {
      question: "Searching for brick factory supply options around Pune's industrial belt?",
      answer: "Factory supply enquiries can cover Sanaswadi, Shikrapur, Koregaon Bhima, Markal, Khed City, Mahalunge Ingale, and nearby industrial locations.",
    },
    {
      question: "Can buyers inspect manufactured bricks before factory dispatch?",
      answer: "Product inspection and sample enquiries can be discussed to evaluate brick dimensions, surface finish, strength specifications, and visible manufacturing defects.",
    },
    {
      question: "What influences the production capacity of a brick manufacturing plant?",
      answer: "Manufacturing machinery, raw material availability, workforce capacity, curing duration, and production technology determine overall factory output.",
    },
    {
      question: "Are factory-produced bricks suitable for large infrastructure developments?",
      answer: "Manufactured bricks and construction blocks can support industrial buildings, housing developments, institutional projects, and commercial infrastructure according to engineering specifications.",
    },
    {
      question: "How can contractors obtain factory-direct brick price quotations?",
      answer: "Contact Pune Brick Supplier with your required product category, technical specifications, estimated order quantity, project location, and preferred dispatch schedule.",
    },
  ];

  const testimonials = [
    {
      id: 1,
      name: "Mr. Dhananjay Jagtap",
      feedback: "Factory-direct brick procurement was our preference for an industrial project in Shikrapur. Pune Brick Supplier provided useful guidance regarding manufacturing specifications and bulk order planning.",
      rating: 5,
    },
    {
      id: 2,
      name: "Mr. Siddharth Mohite",
      feedback: "Consistent brick quality was essential for our residential development. The information about production methods, material grades, and factory supply options helped us plan our purchases.",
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
  "name": "Bricks Factory in Pune",
  "image": "https://www.punebricksupplier.com/assets/images/bricks-factory-in-pune.webp",
  "description": "Source suitable masonry products for your construction projects with Pune Bricks Suppliers. Our construction material sourcing solutions for bulk factory-produced bricks and building blocks cover Red Clay Bricks, Fly Ash Bricks, Cement Bricks, Clay Bricks, AAC Blocks, Siporex Blocks and Paving Blocks. Contractors, builders and property developers can enquire about manufacturing sources, production specifications, brick dimensions and bulk purchase rates. Discuss project-specific material requirements, order quantities and transportation arrangements for construction sites throughout Pune and Pimpri Chinchwad.",
  "brand": {
    "@type": "Brand",
    "name": "Pune Bricks Suppliers"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "21358"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://www.punebricksupplier.com/bricks-factory-in-pune"
  }
};



  return (
    <div>



<Helmet>
  <title>Bricks Factory in Pune | Bulk Factory-Produced Bricks and Building Blocks for Construction Projects | +91 9075153184</title>

  <meta
    name="description"
    content="Looking for a Bricks Factory in Pune? Enquire about Red Clay Bricks, Fly Ash Bricks, Cement Bricks, AAC Blocks and bulk supply rates. Call +91 9075153184."
  />

  <meta
    name="keywords"
    content="Bricks Factory in Pune, Brick Manufacturing Factory Pune, Red Brick Factory Pune, Fly Ash Brick Factory Pune, Clay Brick Factory Pune, Cement Brick Factory Pune, AAC Blocks Factory Pune, Brick Production and Supply Pune"
  />

  <link
    rel="canonical"
    href="https://www.punebricksupplier.com/bricks-factory-in-pune"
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
              <img src='/images/keyword/12.jpg' alt='img' className='img-fluid' />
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

export default Brickfactoryinpune;