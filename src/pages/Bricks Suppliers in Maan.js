// import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Bricksupplierinmaan() {

const cardData = {
    keyword: "Bricks Suppliers in Maan",

    headingDescription:
      "Bricks suppliers in Maan support the growing construction requirements of residential communities, technology corridor developments, commercial properties, and independent houses. Pune Brick Supplier assists builders, architects, contractors, and homeowners with sourcing fly ash bricks, red bricks, clay bricks, cement bricks, concrete blocks, AAC blocks, CLC blocks, Siporex blocks, and paving blocks. From residential projects around Maan village to commercial developments near Hinjawadi IT Park, customers can explore masonry materials according to their construction specifications. Compare brick prices, evaluate material quality, request wholesale quotations, calculate purchasing quantities, and discuss construction site delivery arrangements across Maan and neighbouring areas.",

    topPlaces: [
      {
        title: "Fly Ash Bricks For IT Campuses",
        description:
          "Machine pressed fly ash bricks provide practical masonry options for technology campuses, commercial buildings, and residential developments around Maan. Consistent dimensions can support accurate wall alignment, efficient mortar consumption, and uniform surface finishing according to approved construction specifications."
      },
      {
        title: "Red Bricks For Residential Villas",
        description:
          "Traditional burnt red bricks offer conventional masonry options for residential villas, independent houses, and property extensions. Compare kiln firing consistency, natural clay composition, water absorption characteristics, documented compressive strength, actual brick dimensions, and exterior finishing requirements."
      },
      {
        title: "Exposed Clay Bricks For Designer Walls",
        description:
          "Natural clay facing bricks enhance designer walls, contemporary bungalow elevations, and decorative commercial interiors. Product selection considers terracotta shades, surface textures, dimensional accuracy, firing consistency, compatible mortar joints, weather exposure suitability, and individual architectural preferences."
      },
      {
        title: "Cement Bricks For Business Facilities",
        description:
          "Compacted cement bricks provide masonry options for approved business facilities, commercial utility rooms, and maintenance buildings. Evaluate aggregate composition, curing characteristics, documented compressive strength, material density, actual brick dimensions, and compatibility with intended construction applications."
      },
      {
        title: "Concrete Blocks For Campus Infrastructure",
        description:
          "Precast concrete masonry blocks offer construction options for technology campus utility buildings, equipment rooms, storage facilities, and approved service enclosures. Compare solid and hollow configurations, individual block weight, documented strength classifications, dimensional accuracy, and project-specific purchasing requirements."
      },
      {
        title: "AAC Blocks For Technology Park Buildings",
        description:
          "Autoclaved aerated concrete blocks provide lightweight masonry alternatives for framed technology park buildings, commercial towers, and modern residential complexes. Evaluate suitable wall thicknesses, documented density classifications, thermal characteristics, compatible adhesives, construction quantities, and complete masonry installation expenses."
      },
      {
        title: "CLC Blocks For Co Working Spaces",
        description:
          "Cellular lightweight concrete blocks offer masonry options for approved co working spaces, meeting room partitions, and commercial interior layouts. Compare foam concrete composition, curing consistency, documented density and strength classifications, acoustic requirements, and compatible finishing materials."
      },
      {
        title: "Siporex Blocks For Executive Apartments",
        description:
          "Siporex aerated concrete blocks provide lightweight masonry options for executive apartment interiors, contemporary residential layouts, and approved room divisions. Evaluate available block thicknesses, documented material performance, compatible adhesives, fixture installation requirements, and overall interior construction expenses."
      },
      {
        title: "Architectural Pavers For Corporate Entrances",
        description:
          "Architectural concrete paving blocks enhance corporate entrance plazas, landscaped office pathways, residential driveways, and commercial parking areas. Compare geometric patterns, colour combinations, surface textures, suitable paving thicknesses, documented performance grades, anticipated traffic loads, and drainage arrangements."
      },
      {
        title: "Hollow Blocks For Technical Service Rooms",
        description:
          "Hollow masonry blocks offer construction options for approved technical service rooms, commercial storage partitions, and residential utility enclosures. Evaluate cavity configurations, documented compressive strength, individual unit weight, actual dimensions, fixture compatibility, and intended wall applications."
      }
    ],

    services: [
      {
        name: "Bricks Suppliers in Maan",
        description:
          "Pune Brick Supplier assists residential developers, technology campus contractors, commercial builders, and homeowners with masonry material requirements across Maan. Explore suitable brick varieties, lightweight construction blocks, product specifications, purchasing quantities, wholesale quotations, and location-specific construction material delivery arrangements."
      },
      {
        name: "Red Bricks Suppliers Maan",
        description:
          "Independent villas, traditional village residences, contemporary bungalows, and residential boundary walls can incorporate suitable burnt red bricks. Compare natural clay composition, kiln firing quality, water absorption characteristics, documented compressive strength, actual brick dimensions, and project-specific purchasing quantities."
      },
      {
        name: "Fly Ash Bricks Suppliers Maan",
        description:
          "Technology campus developments, residential townships, commercial buildings, and institutional construction projects can incorporate appropriately specified fly ash bricks. Material evaluation considers dimensional accuracy, surface uniformity, documented strength classifications, mortar consumption, estimated wall coverage, and bulk purchasing expenses."
      },
      {
        name: "Clay Bricks Suppliers Maan",
        description:
          "Achieve distinctive architectural finishes for premium villas, commercial reception areas, decorative residential walls, and exposed masonry features using suitable natural clay bricks. Compare terracotta shades, surface textures, moulding consistency, firing characteristics, weather exposure suitability, and compatible finishing requirements."
      },
      {
        name: "Cement Bricks Suppliers Maan",
        description:
          "Business facilities, commercial maintenance buildings, neighbourhood shops, and residential utility structures require appropriately specified cement masonry products. Evaluate aggregate composition, curing consistency, documented compressive strength, material density, actual brick dimensions, construction quantities, and regional material purchasing arrangements."
      },
      {
        name: "Concrete Bricks Suppliers Maan",
        description:
          "Contractors developing technology campus infrastructure, commercial equipment rooms, storage facilities, and approved service buildings can explore concrete masonry products. Compare solid and hollow configurations, documented strength classifications, individual block weight, dimensional accuracy, fixture compatibility, and material purchasing expenses."
      },
      {
        name: "AAC Blocks Suppliers Maan",
        description:
          "Technology park buildings, framed commercial towers, and multi-storey residential developments can incorporate appropriately specified AAC blocks. Material selection considers suitable wall thicknesses, documented density classifications, thermal characteristics, compatible thin-bed adhesives, cubic metre purchasing requirements, and complete masonry installation expenses."
      },
      {
        name: "CLC Blocks Suppliers Maan",
        description:
          "Co working spaces, corporate meeting rooms, residential study areas, and approved commercial interior layouts can incorporate suitable cellular lightweight concrete blocks. Evaluate foam concrete composition, curing characteristics, documented density and strength classifications, acoustic requirements, compatible finishes, and construction quantities."
      },
      {
        name: "Siporex Blocks Suppliers Maan",
        description:
          "Interior contractors developing executive apartments, contemporary residential layouts, and corporate accommodation facilities can explore suitable Siporex aerated concrete blocks. Compare available thicknesses, documented material performance, compatible adhesives, fixture installation requirements, electrical service arrangements, and overall masonry procurement expenses."
      },
      {
        name: "Paving Blocks Suppliers Maan",
        description:
          "Enhance corporate entrance plazas, landscaped technology campus pathways, residential driveways, and commercial parking facilities with suitable concrete paving blocks. Explore architectural patterns, interlocking designs, colour combinations, appropriate paving thicknesses, documented performance grades, anticipated traffic loads, and drainage arrangements."
      },
      {
        name: "Hollow Bricks Suppliers Maan",
        description:
          "Technical service rooms, commercial storage partitions, residential utility areas, and approved maintenance building enclosures can incorporate suitable hollow masonry bricks. Evaluate cavity configurations, documented compressive strength, individual unit weight, actual dimensions, mortar requirements, fixture compatibility, and intended wall applications."
      },
      {
        name: "Solid Bricks Suppliers Maan",
        description:
          "Conventional residential construction, commercial boundary walls, technology campus utility buildings, and approved property extensions require appropriately specified solid masonry bricks. Compare solid burnt clay bricks, compact fly ash bricks, and cement masonry units according to documented strength, dimensions, and construction requirements."
      },
      {
        name: "Wholesale Bricks Suppliers Maan",
        description:
          "Technology park contractors, township developers, commercial builders, and construction material retailers can explore wholesale brick procurement arrangements serving Maan. Purchasing enquiries consider minimum order quantities, manufacturing availability, product specifications, volume-based quotations, loading expenses, transportation charges, and recurring material requirements."
      },
      {
        name: "Construction Bricks Suppliers Maan",
        description:
          "From corporate office developments and residential townships to independent villas and infrastructure utility buildings, construction projects require suitable masonry materials. Explore conventional bricks, lightweight blocks, concrete masonry units, and paving products according to approved engineering specifications, construction quantities, and procurement budgets."
      },
      {
        name: "Bulk Bricks Suppliers Maan",
        description:
          "Extensive technology campus developments, multi-storey residential projects, integrated townships, and commercial construction require coordinated bulk brick procurement. Evaluate regional manufacturing capacity, production batch availability, quantity-based quotations, multiple truckload requirements, construction site storage arrangements, and phased material replenishment schedules."
      },
      {
        name: "Bricks Manufacturers in Maan",
        description:
          "Construction professionals searching for brick manufacturers serving Maan can evaluate regional production sources according to raw material preparation, manufacturing machinery, moulding techniques, curing or firing consistency, documented quality specifications, production capacity, factory-linked quotations, and construction material dispatch arrangements."
      },
      {
        name: "Bricks Dealers in Maan",
        description:
          "Local homeowners, corporate contractors, architects, and residential developers can explore regional brick dealer purchasing arrangements. Compare available masonry product categories, manufacturer identification, representative product samples, documented material specifications, dealer inventory, retail and wholesale quotations, and regional transportation expenses."
      },
      {
        name: "Affordable Bricks Suppliers Maan",
        description:
          "Optimise technology corridor construction and residential development budgets by comparing economical masonry products compatible with approved building specifications. Evaluate individual brick rates, actual dimensions, usable wall coverage, documented material strength, mortar consumption, purchasing quantities, transportation charges, and complete installation expenses."
      },
      {
        name: "Bricks Price in Maan",
        description:
          "Brick prices in Maan vary according to material composition, actual dimensions, manufacturing techniques, documented strength classifications, purchasing volumes, and regional transportation requirements. Request product-specific quotations for red bricks, fly ash bricks, cement bricks, AAC blocks, Siporex blocks, and concrete paving products."
      },
      {
        name: "Bricks Delivery Service Maan",
        description:
          "Plan construction material delivery enquiries for technology campuses, residential townships, commercial developments, and independent villas across Maan. Share required brick categories, purchasing quantities, construction site addresses, preferred dispatch dates, campus entry requirements, vehicle accessibility, and available unloading facilities."
      }
    ],

    tableData: [
      ["Bricks Suppliers in Maan"],
      ["Red Bricks Suppliers Maan"],
      ["Fly Ash Bricks Suppliers Maan"],
      ["Clay Bricks Suppliers Maan"],
      ["Cement Bricks Suppliers Maan"],
      ["Concrete Bricks Suppliers Maan"],
      ["AAC Blocks Suppliers Maan"],
      ["CLC Blocks Suppliers Maan"],
      ["Siporex Blocks Suppliers Maan"],
      ["Paving Blocks Suppliers Maan"],
      ["Hollow Bricks Suppliers Maan"],
      ["Solid Bricks Suppliers Maan"],
      ["Wholesale Bricks Suppliers Maan"],
      ["Construction Bricks Suppliers Maan"],
      ["Bulk Bricks Suppliers Maan"],
      ["Bricks Manufacturers in Maan"],
      ["Bricks Dealers in Maan"],
      ["Affordable Bricks Suppliers Maan"],
      ["Bricks Price in Maan"],
      ["Bricks Delivery Service Maan"]
    ],

    whychoose: [
      {
        WhyChooseheading: "Technology Campus Masonry Material Procurement For Maan Hinjawadi Phase III IT Park And Corporate Infrastructure Developments",
        WhyChoosedescription:
          "Pune Brick Supplier assists technology campus contractors with suitable masonry material enquiries for office buildings, administrative facilities, and technical service structures. Product selection considers approved structural specifications, documented material performance, suitable wall thicknesses, construction quantities, and coordinated project procurement requirements."
      },
      {
        WhyChooseheading: "Project Specific Brick And Lightweight Block Selection For Mahalunge Maan Town Planning Scheme Residential And Commercial Developments",
        WhyChoosedescription:
          "Integrated residential and commercial developments require organised masonry material planning according to approved building layouts. Developers can compare fly ash bricks, AAC blocks, cement masonry units, and Siporex blocks based on documented strength, wall specifications, construction quantities, and phased purchasing requirements."
      },
      {
        WhyChooseheading: "Traditional Burnt Red Brick And Natural Clay Masonry Options For Maan Gaothan Thakar Vasti And Independent Residential Properties",
        WhyChoosedescription:
          "Local homeowners constructing independent houses or renovating established properties can explore conventional burnt red bricks and natural clay masonry products. Material comparisons consider existing wall compatibility, architectural finishes, documented water absorption characteristics, suitable brick dimensions, mortar requirements, and individual construction budgets."
      },
      {
        WhyChooseheading: "Construction Brick Sourcing For Approved Utility Buildings And Commercial Properties Around Maan Metro Corridor And Transport Infrastructure",
        WhyChoosedescription:
          "Infrastructure-related commercial developments and approved utility buildings require masonry materials suited to their functional specifications. Contractors can evaluate cement bricks, concrete blocks, solid masonry units, and fly ash bricks according to documented strength, intended wall applications, construction quantities, and procurement schedules."
      },
      {
        WhyChooseheading: "Lightweight Interior Masonry Solutions For Maan Corporate Accommodation Executive Apartments And Modern Co Working Space Developments",
        WhyChoosedescription:
          "Contemporary corporate accommodation and workspace interiors benefit from carefully planned partition materials. Customers can compare AAC blocks, CLC blocks, and Siporex blocks according to documented density classifications, acoustic requirements, suitable wall thicknesses, fixture compatibility, electrical service arrangements, and complete installation expenses."
      },
      {
        WhyChooseheading: "Architectural Concrete Paving Block Selection For Maan MIDC Corporate Entrance Plazas Office Landscapes And Commercial Parking Facilities",
        WhyChoosedescription:
          "Corporate property developers can explore decorative and functional concrete paving products for entrance plazas, landscaped walkways, and parking facilities. Material evaluation considers architectural patterns, surface textures, suitable paving thicknesses, documented performance grades, anticipated vehicle loads, drainage arrangements, and outdoor installation budgets."
      },
      {
        WhyChooseheading: "Factory Linked Wholesale Brick Quotations And Multi Phase Bulk Purchasing For Maan Technology Corridor Construction Contractors",
        WhyChoosedescription:
          "Large technology corridor developments require procurement planning aligned with construction progress and material storage capacity. Contractors can compare regional manufacturing quotations, production batch availability, documented product specifications, purchasing volumes, truckload requirements, transportation expenses, and phased replenishment schedules."
      },
      {
        WhyChooseheading: "Construction Material Delivery Coordination Across Maan Hinjawadi Phase II Phase III Mahalunge Nande And Marunji",
        WhyChoosedescription:
          "Material transportation enquiries across Maan and neighbouring development corridors consider peak-hour IT traffic, commercial campus entry requirements, construction approach roads, permissible vehicle capacities, and available unloading facilities. Customers can discuss consignment quantities, suitable dispatch schedules, protected storage arrangements, and phased deliveries."
      }
    ]
  };

  
const faqData = [
  {
    question: "Where can builders source construction bricks for projects in Maan?",
    answer: "Pune Brick Supplier handles enquiries for fly ash bricks, red clay bricks, cement bricks, and lightweight blocks required for residential, commercial, and industrial construction projects throughout Maan.",
  },
  {
    question: "Are fly ash bricks suitable for residential developments around Maan and Hinjawadi?",
    answer: "Fly ash bricks are commonly considered for residential wall construction because of their uniform dimensions, consistent shape, and suitability for different masonry applications, subject to project specifications.",
  },
  {
    question: "What materials are available for commercial buildings in Maan MIDC?",
    answer: "Developers can enquire about cement bricks, fly ash bricks, AAC blocks, and Siporex blocks for commercial structures, office partitions, utility areas, and other approved masonry applications.",
  },
  {
    question: "Can homeowners arrange red clay brick supplies for bungalow construction in Maan?",
    answer: "Yes, individual homeowners can enquire about red clay bricks, traditional clay bricks, and cement bricks according to their house plans, construction requirements, and estimated quantities.",
  },
  {
    question: "Which nearby areas around Maan can request brick delivery quotations?",
    answer: "Construction enquiries can cover Marunji, Nere, Hinjawadi, Jambhe, Kasarsai, Punawale, and residential developments surrounding Maan, subject to delivery availability.",
  },
  {
    question: "Why do contractors compare AAC blocks with conventional bricks?",
    answer: "AAC blocks are lightweight masonry materials that can help reduce structural dead loads and support faster wall construction. Contractors should compare block specifications, installation requirements, and project suitability before purchasing.",
  },
  {
    question: "Are paving blocks available for society entrances and outdoor spaces in Maan?",
    answer: "Paving block enquiries can include requirements for residential society entrances, parking spaces, pedestrian pathways, garden surroundings, driveways, and commercial outdoor developments.",
  },
  {
    question: "How should construction companies estimate bulk brick requirements?",
    answer: "Quantity planning should consider the total wall area, brick or block dimensions, wall thickness, mortar joints, architectural drawings, expected wastage, and delivery schedule before placing bulk orders.",
  },
  {
    question: "Does Pune Brick Supplier handle enquiries for multiple masonry product categories?",
    answer: "Customers can enquire about fly ash bricks, red clay bricks, clay bricks, cement bricks, AAC blocks, Siporex blocks, and concrete paving blocks for different construction applications in Maan.",
  },
  {
    question: "What information is needed to receive a wholesale brick quotation in Maan?",
    answer: "Share your preferred material, approximate quantity, required dimensions, construction site location, and expected delivery timeline to receive a quotation based on your procurement requirements.",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Mr. Prathamesh Jagtap",
    feedback: "We needed fly ash bricks and cement bricks for a residential construction project in Maan. Pune Brick Supplier helped us understand the available material options and plan our requirements according to the construction stages.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mrs. Vaishali Deshmukh",
    feedback: "Our property development near Marunji required AAC blocks and paving materials. The product information and guidance regarding quantity estimation made our material selection process easier.",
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
  "name": "Bricks Suppliers in Maan",
  "image": "https://www.punebricksupplier.com/assets/images/bricks-suppliers-in-maan.webp",
  "description": "Efficient material procurement is essential for technology parks, residential developments and commercial construction projects across Maan. Pune Bricks Suppliers helps customers explore Fly Ash Bricks, Siporex Blocks, Cement Bricks, Clay Bricks, AAC Blocks, Red Clay Bricks and Paving Blocks. Construction companies, civil engineers and individual property owners around Maan, Hinjawadi Phase 2, Hinjawadi Phase 3, Marunji and Bhoirwadi can enquire about masonry specifications, wholesale pricing and scheduled transportation. Select suitable building materials for corporate facilities, residential complexes, office partitions, staff accommodation and landscaped premises according to architectural requirements and estimated construction quantities.",
  "brand": {
    "@type": "Brand",
    "name": "Pune Bricks Suppliers"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "22847"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "url": "https://www.punebricksupplier.com/bricks-suppliers-in-maan"
  }
};




  return (
    <div>


<Helmet>
  <title>Bricks Suppliers in Maan | Bulk Fly Ash Bricks and Masonry Blocks for Technology Parks and Corporate Infrastructure Projects | +91 9075153184</title>

  <meta
    name="description"
    content="Find Bricks Suppliers in Maan for Red Bricks, Fly Ash Bricks, Clay Bricks, Cement Bricks, AAC Blocks and Siporex Blocks. Call +91 9075153184."
  />

  <meta
    name="keywords"
    content="Bricks Suppliers in Maan, Red Bricks Suppliers Maan, Fly Ash Bricks Suppliers Maan, Clay Bricks Suppliers Maan, Cement Bricks Suppliers Maan, Concrete Bricks Suppliers Maan, AAC Blocks Suppliers Maan, CLC Blocks Suppliers Maan, Siporex Blocks Suppliers Maan, Paving Blocks Suppliers Maan, Hollow Bricks Suppliers Maan, Solid Bricks Suppliers Maan, Wholesale Bricks Suppliers Maan"
  />

  <link
    rel="canonical"
    href="https://www.punebricksupplier.com/bricks-suppliers-in-maan"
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
              <img src='/images/keyword/107.jpg' alt='img' className='img-fluid' />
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

export default Bricksupplierinmaan;