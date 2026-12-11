// import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Bricksupplierinwakad() {

const cardData = {
    keyword: "Bricks Suppliers in Wakad",

    headingDescription:
      "Looking for bricks suppliers in Wakad for your upcoming residential or commercial construction project? Pune Brick Supplier assists homeowners, builders, contractors, and property developers with suitable masonry material procurement. Explore red bricks, fly ash bricks, clay bricks, cement bricks, concrete blocks, AAC blocks, CLC blocks, Siporex blocks, and paving blocks according to your building specifications. From modern apartment complexes near Bhumkar Chowk and Datta Mandir Road to commercial properties around Wakad Highway and Vishal Nagar, we support material selection, wholesale purchasing enquiries, bulk quotations, and construction site delivery planning according to individual project requirements and budgets.",

    topPlaces: [
      {
        title: "Fly Ash Bricks For Apartments",
        description:
          "Explore fly ash bricks for apartment complexes, residential societies, and commercial developments across Wakad. Compare dimensional consistency, documented compressive strength, compatible mortar requirements, estimated wall coverage, purchasing quantities, and material expenses for efficient residential masonry construction."
      },
      {
        title: "Solid Red Housing Bricks",
        description:
          "Solid red bricks offer conventional masonry options for independent houses, duplex residences, and approved property extensions. Evaluate natural clay composition, firing consistency, water absorption characteristics, actual brick dimensions, documented material strength, and project-specific purchasing requirements."
      },
      {
        title: "Textured Clay Facing Bricks",
        description:
          "Add architectural character to residential elevations, commercial facades, and decorative masonry surfaces with suitable textured clay bricks. Compare natural colour variations, surface finishes, firing characteristics, dimensional accuracy, compatible installation materials, and construction material purchasing expenses."
      },
      {
        title: "Cement Bricks For Retail Spaces",
        description:
          "Consider suitable cement bricks for approved retail spaces, commercial service rooms, neighbourhood shopping complexes, and utility buildings. Evaluate aggregate composition, mechanical compaction, curing characteristics, documented compressive strength, actual brick dimensions, and project-specific material procurement quotations."
      },
      {
        title: "Concrete Blocks For Parking Structures",
        description:
          "Explore concrete masonry blocks for approved parking area partitions, residential service enclosures, and commercial utility structures. Compare solid and hollow configurations, material density, documented strength classifications, actual block dimensions, masonry coverage, and construction site transportation requirements."
      },
      {
        title: "AAC Blocks For Gated Communities",
        description:
          "Modern gated communities can incorporate appropriately specified AAC blocks for approved residential masonry applications. Evaluate suitable wall thicknesses, documented density classifications, thermal characteristics, compatible thin-bed adhesives, building-wise material quantities, and complete masonry installation expenses."
      },
      {
        title: "CLC Blocks For Compact Apartments",
        description:
          "Discover cellular lightweight concrete blocks for approved compact apartment layouts, internal room divisions, and residential utility partitions. Compare foam concrete composition, documented density and strength classifications, curing characteristics, suitable block dimensions, compatible finishing materials, and purchasing quantities."
      },
      {
        title: "Siporex Blocks For Duplex Interiors",
        description:
          "Consider Siporex aerated blocks for approved duplex interiors, residential bedroom partitions, and contemporary living spaces across Wakad. Evaluate suitable wall thicknesses, dimensional consistency, documented material properties, compatible jointing materials, estimated construction quantities, and material procurement expenses."
      },
      {
        title: "Interlocking Pavers For Residential Driveways",
        description:
          "Enhance residential driveways, housing society entrances, landscaped gardens, and pedestrian pathways with suitable interlocking concrete pavers. Compare decorative patterns, surface textures, documented paving grades, anticipated traffic conditions, suitable block thicknesses, drainage arrangements, and installation expenses."
      },
      {
        title: "Hollow Blocks For Service Walls",
        description:
          "Hollow masonry blocks provide construction options for approved residential service walls, commercial storage rooms, and utility partitions. Evaluate cavity configurations, individual unit weight, documented compressive strength, actual block dimensions, fixture compatibility, material consumption, and purchasing quotations."
      }
    ],

    services: [
      {
        name: "Bricks Suppliers in Wakad",
        description:
          "Pune Brick Supplier assists customers with masonry material procurement for residential apartments, independent houses, commercial properties, and infrastructure projects across Wakad. Explore suitable brick categories, documented material specifications, quantity-based quotations, wholesale purchasing enquiries, and construction site delivery arrangements."
      },
      {
        name: "Red Bricks Suppliers Wakad",
        description:
          "Building a new house or extending an existing residential property in Wakad? Consider red bricks according to approved masonry specifications, natural clay characteristics, kiln firing consistency, documented compressive strength, actual brick dimensions, required purchasing quantities, and transportation expenses."
      },
      {
        name: "Fly Ash Bricks Suppliers Wakad",
        description:
          "Apartment developers and residential contractors can explore fly ash bricks for suitable masonry applications across Wakad. Evaluate cementitious composition, dimensional tolerances, documented strength classifications, compatible mortar consumption, surface finishing requirements, bulk purchasing quotations, and scheduled construction material deliveries."
      },
      {
        name: "Clay Bricks Suppliers Wakad",
        description:
          "Natural clay bricks bring traditional masonry characteristics and architectural appeal to residential and commercial properties. Compare available surface textures, moulding techniques, firing consistency, natural colour variations, documented material strength, construction quantities, and complete purchasing expenses for Wakad projects."
      },
      {
        name: "Cement Bricks Suppliers Wakad",
        description:
          "Commercial shops, residential utility buildings, and approved property enclosures require masonry products suited to their intended applications. Explore cement bricks according to aggregate quality, mechanical compaction, curing characteristics, documented strength classifications, dimensional accuracy, purchasing quantities, and delivery requirements."
      },
      {
        name: "Concrete Bricks Suppliers Wakad",
        description:
          "For approved parking area partitions, commercial storage buildings, residential compounds, and service structures, consider suitable concrete masonry products. Compare solid and hollow configurations, aggregate composition, material density, documented compressive strength, actual dimensions, and project-specific procurement quotations."
      },
      {
        name: "AAC Blocks Suppliers Wakad",
        description:
          "Contemporary residential towers and gated communities across Wakad can incorporate appropriately specified AAC masonry blocks. Evaluate suitable block thicknesses, documented density classifications, thermal characteristics, compatible thin-bed adhesives, cubic metre quotations, floor-wise material requirements, and scheduled construction deliveries."
      },
      {
        name: "CLC Blocks Suppliers Wakad",
        description:
          "Space-efficient apartment layouts may benefit from suitably specified cellular lightweight concrete blocks for internal partitions. Compare foam concrete composition, documented density and strength classifications, curing characteristics, actual block dimensions, compatible finishing materials, construction quantities, and complete installation expenses."
      },
      {
        name: "Siporex Blocks Suppliers Wakad",
        description:
          "Planning duplex interiors, apartment room divisions, or contemporary commercial spaces in Wakad? Explore Siporex aerated blocks according to approved wall specifications, suitable block thicknesses, documented material properties, dimensional consistency, compatible jointing materials, purchasing quantities, and delivery arrangements."
      },
      {
        name: "Paving Blocks Suppliers Wakad",
        description:
          "Improve outdoor surfaces with suitable concrete paving blocks for residential driveways, society entrance areas, landscaped gardens, and commercial parking spaces. Evaluate decorative patterns, surface textures, documented paving grades, suitable block thicknesses, anticipated vehicle movement, drainage requirements, and installation expenses."
      },
      {
        name: "Hollow Bricks Suppliers Wakad",
        description:
          "Where building specifications permit hollow masonry, customers can consider suitable brick and block configurations for residential utility walls and commercial partitions. Evaluate cavity arrangements, material composition, individual unit weight, documented compressive strength, actual dimensions, and construction purchasing requirements."
      },
      {
        name: "Solid Bricks Suppliers Wakad",
        description:
          "Choose suitable solid masonry products for approved residential and commercial construction projects in Wakad. Compare burnt clay bricks, fly ash bricks, cement bricks, and solid concrete units according to material density, dimensional accuracy, documented strength classifications, and delivered purchasing costs."
      },
      {
        name: "Lightweight Bricks Suppliers Wakad",
        description:
          "Upper-floor masonry construction requires careful consideration of material weight and approved structural specifications. Explore lightweight cellular concrete products and suitable lightweight aggregate bricks according to documented density, compressive strength, handling requirements, vertical transportation expenses, and overall installation costs."
      },
      {
        name: "Eco Friendly Bricks Suppliers Wakad",
        description:
          "Sustainable residential construction involves evaluating the documented environmental characteristics of masonry products. Consider bricks incorporating suitable industrial byproducts, recycled aggregates, or resource-efficient production methods while comparing material composition, verified performance, construction suitability, purchasing quantities, and complete procurement expenses."
      },
      {
        name: "Wholesale Bricks Suppliers Wakad",
        description:
          "Residential developers, civil contractors, and construction material retailers can request wholesale brick purchasing quotations for Wakad projects. Compare volume-based commercial rates, minimum order requirements, manufacturing availability, documented product specifications, potential quantity discounts, and complete material transportation expenses."
      },
      {
        name: "Construction Bricks Suppliers Wakad",
        description:
          "Every construction project has different masonry requirements depending on building layouts and intended applications. Explore suitable construction bricks for residential towers, independent houses, retail complexes, community facilities, and commercial developments according to approved specifications, material quantities, and purchasing budgets."
      },
      {
        name: "Bulk Bricks Suppliers Wakad",
        description:
          "Multi-building residential developments require coordinated bulk material purchasing throughout different construction stages. Explore brick procurement enquiries according to anticipated masonry consumption, available production batches, manufacturing capacity, volume-based quotations, permissible vehicle loading requirements, and phased construction site delivery schedules."
      },
      {
        name: "Bricks Manufacturers in Wakad",
        description:
          "Customers searching for brick manufacturers serving Wakad can compare regional production sources according to manufacturing methods, raw material composition, production capacity, documented quality specifications, factory-linked quotations, minimum purchasing quantities, and construction material dispatch arrangements before confirming orders."
      },
      {
        name: "Bricks Dealers in Wakad",
        description:
          "Local construction material dealers can provide different purchasing options for residential and commercial masonry requirements. Compare available brick categories, documented product specifications, regional inventory, retail purchasing rates, wholesale conditions, and transportation expenses across Wakad and surrounding development areas."
      },
      {
        name: "Bricks Delivery Service Wakad",
        description:
          "Coordinate construction material delivery enquiries across Wakad, Bhumkar Chowk, Datta Mandir Road, Vishal Nagar, and nearby locations. Share required brick categories, purchasing quantities, construction site addresses, preferred dispatch timings, vehicle accessibility details, society entry requirements, and unloading arrangements."
      }
    ],

    tableData: [
      ["Bricks Suppliers in Wakad"],
      ["Red Bricks Suppliers Wakad"],
      ["Fly Ash Bricks Suppliers Wakad"],
      ["Clay Bricks Suppliers Wakad"],
      ["Cement Bricks Suppliers Wakad"],
      ["Concrete Bricks Suppliers Wakad"],
      ["AAC Blocks Suppliers Wakad"],
      ["CLC Blocks Suppliers Wakad"],
      ["Siporex Blocks Suppliers Wakad"],
      ["Paving Blocks Suppliers Wakad"],
      ["Hollow Bricks Suppliers Wakad"],
      ["Solid Bricks Suppliers Wakad"],
      ["Lightweight Bricks Suppliers Wakad"],
      ["Eco Friendly Bricks Suppliers Wakad"],
      ["Wholesale Bricks Suppliers Wakad"],
      ["Construction Bricks Suppliers Wakad"],
      ["Bulk Bricks Suppliers Wakad"],
      ["Bricks Manufacturers in Wakad"],
      ["Bricks Dealers in Wakad"],
      ["Bricks Delivery Service Wakad"]
    ],

    whychoose: [
      {
        WhyChooseheading: "Residential Masonry Procurement For Wakad Apartment Complexes And Gated Communities",
        WhyChoosedescription:
          "Pune Brick Supplier assists residential developers with masonry material enquiries suited to apartment complexes and gated community construction. Building-specific procurement planning considers approved wall specifications, residential layouts, anticipated material consumption, purchasing budgets, construction milestones, and coordinated material dispatch requirements."
      },
      {
        WhyChooseheading: "Brick Selection For Compact Homes And Space Efficient Apartment Layouts",
        WhyChoosedescription:
          "Efficient residential layouts require careful selection of masonry thickness without compromising approved building requirements. Compare conventional bricks, AAC blocks, CLC blocks, and Siporex products according to suitable partition dimensions, documented performance characteristics, usable floor space considerations, and complete installation expenses."
      },
      {
        WhyChooseheading: "Construction Material Planning For Wakad Retail Complexes And High Street Developments",
        WhyChoosedescription:
          "Retail outlets, shopping complexes, restaurants, and neighbourhood commercial establishments require masonry products suited to their approved architectural layouts. Application-specific material comparisons consider wall configurations, fixture requirements, surface finishes, documented compressive strength, construction quantities, and project-specific purchasing quotations."
      },
      {
        WhyChooseheading: "Compatible Brick And Block Selection For Residential Plumbing And Electrical Installations",
        WhyChoosedescription:
          "Modern apartment construction requires coordination between masonry work and building service installations. Evaluate suitable brick dimensions, approved service layouts, permitted cutting methods, fixture compatibility, and finishing requirements to help contractors organise masonry procurement alongside electrical and plumbing installation schedules."
      },
      {
        WhyChooseheading: "Construction Material Budget Planning For Independent Homeowners And Small Builders",
        WhyChoosedescription:
          "Independent homeowners and small construction contractors can compare masonry products according to available budgets and actual project requirements. Purchasing enquiries consider estimated wall coverage, usable brick quantities, mortar consumption, potential material wastage, transportation expenses, and complete construction material costs."
      },
      {
        WhyChooseheading: "Matching Paving Products For Residential Driveways And Existing Society Landscapes",
        WhyChoosedescription:
          "Housing society improvements and residential driveway renovations require paving materials compatible with existing outdoor surfaces. Compare available block patterns, colour variations, actual dimensions, documented paving grades, drainage requirements, replacement quantities, and anticipated vehicle movement before selecting suitable paving products."
      },
      {
        WhyChooseheading: "Organised Brick Deliveries Around Bhumkar Chowk Wakad Highway And Datta Mandir Road",
        WhyChoosedescription:
          "Busy residential roads, highway junctions, and restricted society entrances can influence construction material transportation. Advance delivery enquiries consider permitted vehicle movement, site entry procedures, unloading space, preferred dispatch timings, and available storage facilities to support organised material procurement planning."
      },
      {
        WhyChooseheading: "Flexible Brick Purchasing Across Wakad Vishal Nagar Tathawade And Nearby Residential Corridors",
        WhyChoosedescription:
          "Builders managing multiple residential projects can compare regional brick sourcing options according to manufacturing availability, dealer inventory, product specifications, quantity-based quotations, and transportation distances. Flexible procurement planning supports individual construction schedules, recurring material requirements, and effective purchasing budget management."
      }
    ]
  };


  
const faqData = [
    {
      question: "Where can homeowners and contractors find Bricks Suppliers in Wakad?",
      answer: "Pune Brick Supplier handles building material enquiries for residential towers, commercial spaces, bungalow projects, property extensions, and ongoing construction work in Wakad.",
    },
    {
      question: "What brick materials are suitable for high-rise apartments near Bhumkar Chowk?",
      answer: "AAC blocks and fly ash bricks can be considered according to structural design, masonry weight, wall thickness, and approved building specifications.",
    },
    {
      question: "Can I purchase bricks for renovating an existing flat in Wakad?",
      answer: "Customers can enquire about suitable masonry materials for kitchen modifications, internal partitions, additional rooms, and renovation work, subject to building permissions.",
    },
    {
      question: "Why should developers compare brick dimensions before finalising an order?",
      answer: "Accurate dimensions help calculate material quantities, maintain consistent wall thickness, reduce unnecessary cutting, and minimise mortar consumption during masonry work.",
    },
    {
      question: "Are construction brick supply enquiries accepted near Datta Mandir Road?",
      answer: "Customers can discuss material requirements for Datta Mandir Road, Vishal Nagar, Bhumkar Chowk, Tathawade, Thergaon, Punawale, and nearby Wakad locations.",
    },
    {
      question: "Which building materials can be purchased through Pune Brick Supplier?",
      answer: "The product enquiry range includes fly ash bricks, clay bricks, red clay bricks, cement bricks, paving blocks, AAC blocks, and Siporex blocks.",
    },
    {
      question: "How can housing societies select paving blocks for parking renovations?",
      answer: "Consider vehicle movement, expected traffic loads, block thickness, drainage requirements, surface finish, and proper foundation preparation before selecting paving materials.",
    },
    {
      question: "Is ordering bricks according to individual floor requirements a practical option?",
      answer: "Floor-wise procurement can help manage limited storage space, minimise material handling, and coordinate deliveries with ongoing masonry work in multistorey buildings.",
    },
    {
      question: "What should be included in a wholesale brick quotation for Wakad?",
      answer: "A detailed quotation should specify brick dimensions, material grade, unit price, total quantity, applicable taxes, transportation expenses, and unloading terms.",
    },
    {
      question: "Can I discuss my construction budget before selecting brick materials?",
      answer: "Share your project specifications, estimated wall area, preferred material, and budget with Pune Brick Supplier to explore suitable purchasing options.",
    },
  ];

  const testimonials = [
    {
      id: 1,
      name: "Mr. Chinmay Barve",
      feedback: "Our apartment development near Bhumkar Chowk required lightweight masonry materials. The guidance regarding AAC block dimensions and floor-wise material requirements helped with procurement planning.",
      rating: 5,
    },
    {
      id: 2,
      name: "Mrs. Pallavi Nimbalkar",
      feedback: "We needed paving blocks and cement bricks for our property near Datta Mandir Road. Pune Brick Supplier provided useful information about material selection and estimated purchasing costs.",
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
  "name": "Bricks Suppliers in Wakad",
  "image": "https://www.punebricksupplier.com/assets/images/bricks-suppliers-in-wakad.webp",
  "description": "Choosing appropriate bricks and building blocks is essential for residential construction and commercial property development in Wakad. Pune Bricks Suppliers helps buyers explore Fly Ash Bricks, AAC Blocks, Clay Bricks, Red Clay Bricks, Paving Blocks, Cement Bricks and Siporex Blocks for different masonry applications. Customers around Datta Mandir Road, Bhumkar Chowk, Vishal Nagar and Wakad-Hinjawadi Road can enquire about material quality, size options and bulk purchase rates. Obtain construction material quotations for apartment projects, property renovations, partition walls and landscaped outdoor spaces according to site requirements.",
  "brand": {
    "@type": "Brand",
    "name": "Pune Bricks Suppliers"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "21836"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "url": "https://www.punebricksupplier.com/bricks-suppliers-in-wakad"
  }
};







  return (
    <div>



<Helmet>
  <title>Bricks Suppliers in Wakad | Quality Masonry Material Procurement for Apartment Developments and Property Renovations | +91 9075153184</title>

  <meta
    name="description"
    content="Find Bricks Suppliers in Wakad for Red Bricks, Fly Ash Bricks, Clay Bricks, Cement Bricks and AAC Blocks. Enquire about bulk prices. Call +91 9075153184."
  />

  <meta
    name="keywords"
    content="Bricks Suppliers in Wakad, Red Bricks Suppliers Wakad, Fly Ash Bricks Suppliers Wakad, Clay Bricks Suppliers Wakad, Cement Bricks Suppliers Wakad, Concrete Bricks Suppliers Wakad, AAC Blocks Suppliers Wakad, Wholesale Bricks Suppliers Wakad, Building Bricks Suppliers Wakad"
  />

  <link
    rel="canonical"
    href="https://www.punebricksupplier.com/bricks-suppliers-in-wakad"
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
              <img src='/images/keyword/57.jpg' alt='img' className='img-fluid' />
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

export default Bricksupplierinwakad;