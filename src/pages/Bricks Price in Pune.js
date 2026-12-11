// import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function BricksPriceInPune() {

const cardData = {
    keyword: "Bricks Price in Pune",

    headingDescription:
      "Plan your construction material budget with Pune Brick Supplier and explore bricks price in Pune for residential, commercial, and industrial building projects. Compare purchasing quotations for red bricks, fly ash bricks, clay bricks, cement bricks, concrete blocks, AAC blocks, CLC blocks, and other masonry products. We assist homeowners, builders, civil contractors, architects, and material dealers with per-piece pricing enquiries, wholesale rates, factory-linked quotations, and bulk order requirements. Customers across Pune and Pimpri Chinchwad can evaluate material grades, brick dimensions, purchasing quantities, transportation expenses, and complete construction site delivery costs before confirming suitable masonry purchases.",

    topPlaces: [
      {
        title: "Standard Grade Red Bricks With Per Piece Pricing",
        description:
          "Explore standard-grade red bricks for conventional residential and commercial masonry construction. Purchasing quotations depend on actual brick dimensions, clay quality, firing characteristics, strength classifications, order quantities, and transportation expenses to the preferred construction site."
      },
      {
        title: "Economical Fly Ash Bricks With Quantity Based Rates",
        description:
          "Compare fly ash brick purchasing quotations for independent houses, apartment developments, and commercial construction. Evaluate material composition, verified strength, dimensional consistency, required quantities, mortar consumption, and transportation expenses to determine overall masonry construction costs."
      },
      {
        title: "Traditional Clay Bricks With Kiln Based Pricing",
        description:
          "Discover traditional clay brick purchasing options based on raw material quality, moulding methods, kiln firing expenses, and seasonal manufacturing availability. Compare suitable brick grades, individual unit prices, estimated material wastage, and delivered construction costs."
      },
      {
        title: "Solid Cement Bricks With Grade Wise Quotations",
        description:
          "Explore solid cement brick prices according to cementitious composition, aggregate quality, manufacturing techniques, verified compressive strength, and actual brick dimensions. Grade-wise purchasing comparisons help contractors select suitable masonry materials within approved construction specifications and budgets."
      },
      {
        title: "Precast Concrete Blocks With Size Based Pricing",
        description:
          "Compare precast concrete block quotations according to block thickness, solid or hollow configurations, aggregate composition, and verified material strength. Consider individual block coverage, purchasing quantities, installation expenses, and transportation requirements when calculating complete masonry costs."
      },
      {
        title: "AAC Blocks With Cubic Metre Based Rates",
        description:
          "Explore AAC block purchasing quotations based on cubic metre rates, individual block dimensions, density classifications, and required wall volumes. Comparing block prices alongside compatible mortar consumption, handling expenses, and installation costs supports informed construction budget planning."
      },
      {
        title: "CLC Blocks With Density Based Pricing",
        description:
          "Discover cellular lightweight concrete block pricing according to material density, foam concrete composition, verified strength, curing characteristics, and actual unit dimensions. Evaluate purchasing quantities, wall coverage, transportation expenses, and installation requirements before arranging suitable procurement."
      },
      {
        title: "Hollow Masonry Blocks With Thickness Wise Rates",
        description:
          "Compare hollow masonry block quotations across different thicknesses, cavity configurations, material compositions, and strength classifications. Evaluate actual block dimensions, individual unit weight, approved wall applications, required quantities, and complete construction site delivery expenses."
      },
      {
        title: "Siporex Blocks With Project Based Quotations",
        description:
          "Explore Siporex block purchasing enquiries according to required wall thicknesses, actual block dimensions, material specifications, and total masonry volumes. Project-based quotation comparisons can help customers evaluate material purchasing costs, transportation arrangements, and compatible installation expenses."
      },
      {
        title: "Concrete Paving Blocks With Square Foot Pricing",
        description:
          "Discover concrete paving block quotations based on surface coverage, block thickness, colour, shape, finish, and verified performance classifications. Compare square foot material rates, installation requirements, bedding expenses, purchasing quantities, and transportation costs for outdoor development projects."
      }
    ],

    services: [
      {
        name: "Bricks Price in Pune",
        description:
          "Pune Brick Supplier assists customers with brick pricing enquiries for residential, commercial, and industrial construction projects. Compare red bricks, fly ash bricks, cement bricks, and lightweight masonry blocks according to material specifications, purchasing quantities, and construction site delivery expenses."
      },
      {
        name: "Bricks Rate Per Piece Pune",
        description:
          "Calculate individual brick purchasing expenses according to material composition, actual dimensions, manufacturing quality, and required quantities. Per-piece rate comparisons help homeowners and contractors estimate material budgets while considering applicable taxes, transportation charges, and expected construction wastage."
      },
      {
        name: "Bricks Price List Pune",
        description:
          "Request a product-wise brick price list covering red clay bricks, fly ash bricks, cement bricks, concrete blocks, AAC blocks, and other masonry products. Compare available dimensions, material grades, purchasing rates, wholesale quantities, and applicable delivery charges."
      },
      {
        name: "Red Bricks Price Pune",
        description:
          "Estimate red brick purchasing expenses according to clay composition, firing quality, brick dimensions, verified strength classifications, and required quantities. Compare conventional kiln-fired red brick quotations for residential walls, commercial masonry, compound walls, and approved building construction applications."
      },
      {
        name: "Fly Ash Bricks Price Pune",
        description:
          "Explore fly ash brick pricing options based on raw material composition, manufacturing techniques, dimensional consistency, curing quality, and verified compressive strength. Compare retail and wholesale purchasing quotations alongside mortar requirements, transportation expenses, and complete masonry installation costs."
      },
      {
        name: "Clay Bricks Price Pune",
        description:
          "Discover clay brick purchasing quotations according to natural clay quality, moulding techniques, kiln firing expenses, surface characteristics, and seasonal availability. Evaluate suitable brick grades, actual dimensions, required quantities, transportation arrangements, and overall construction material budget requirements."
      },
      {
        name: "Cement Bricks Price Pune",
        description:
          "Compare cement brick purchasing rates based on cementitious binder proportions, aggregate quality, mechanical compaction, curing characteristics, and verified strength grades. Customers can request customised quotations for suitable cement masonry products according to approved construction specifications and purchasing quantities."
      },
      {
        name: "Concrete Bricks Price Pune",
        description:
          "Evaluate concrete brick pricing according to material density, aggregate composition, manufacturing methods, solid or hollow configurations, and actual unit dimensions. Compare purchasing rates, estimated wall coverage, transportation expenses, and installation requirements for residential and commercial masonry projects."
      },
      {
        name: "AAC Blocks Price Pune",
        description:
          "Explore AAC block purchasing quotations according to four-inch, six-inch, and eight-inch thickness options, verified density classifications, and actual block dimensions. Compare per-piece rates, cubic metre prices, compatible mortar expenses, transportation charges, and complete lightweight masonry construction costs."
      },
      {
        name: "CLC Blocks Price Pune",
        description:
          "Estimate cellular lightweight concrete block expenses according to material density, cementitious composition, foam manufacturing technology, curing quality, and required block dimensions. Compare available CLC block quotations, purchasing quantities, installation expenses, and construction site delivery arrangements."
      },
      {
        name: "Hollow Bricks Price Pune",
        description:
          "Discover hollow brick purchasing rates based on cavity configurations, material composition, wall thickness, individual unit weight, and verified strength specifications. Evaluate suitable hollow masonry products according to approved construction applications, required quantities, installation costs, and transportation expenses."
      },
      {
        name: "Solid Bricks Price Pune",
        description:
          "Compare solid brick purchasing quotations for fly ash, burnt clay, cement, and concrete masonry products. Material-specific pricing considerations include verified compressive strength, manufacturing quality, brick dimensions, individual unit weight, required purchasing quantities, and construction site delivery expenses."
      },
      {
        name: "Bricks Wholesale Price Pune",
        description:
          "Request wholesale brick pricing quotations for residential townships, commercial complexes, industrial developments, and construction material dealerships. Compare quantity-based rates, available product categories, minimum order requirements, manufacturing availability, commercial purchasing conditions, loading expenses, and transportation arrangements."
      },
      {
        name: "Bricks Factory Price Pune",
        description:
          "Explore factory-linked brick purchasing quotations according to manufacturing methods, raw material expenses, production quantities, material specifications, and dispatch requirements. Compare factory-level rates with dealer quotations while considering applicable taxes, transportation charges, unloading expenses, and minimum order conditions."
      },
      {
        name: "Bricks Price Today Pune",
        description:
          "Request updated brick pricing information according to prevailing raw material expenses, manufacturing availability, market demand, and transportation charges. Pune Brick Supplier assists customers with current quotation enquiries for different masonry products based on required specifications and purchasing quantities."
      },
      {
        name: "Bricks Price Near Me Pune",
        description:
          "Compare brick purchasing quotations from suitable procurement sources serving your preferred construction location across Pune and surrounding areas. Share required brick types, material dimensions, purchasing quantities, and delivery address to evaluate regional pricing and transportation expenses."
      },
      {
        name: "Bricks Price With Delivery Pune",
        description:
          "Calculate complete brick purchasing expenses by combining material rates with applicable transportation charges, loading expenses, unloading requirements, and construction site accessibility considerations. Delivered-price quotations help customers compare procurement options and prepare more accurate construction material budgets."
      },
      {
        name: "1000 Bricks Price Pune",
        description:
          "Estimate the purchasing cost of 1000 bricks according to selected material type, individual brick rates, actual dimensions, and verified quality classifications. Request quantity-specific quotations covering material expenses, applicable taxes, transportation arrangements, and unloading charges before confirming orders."
      },
      {
        name: "Bulk Bricks Price Pune",
        description:
          "Coordinate bulk brick pricing enquiries for large residential developments, commercial buildings, industrial facilities, and extensive masonry projects. Compare volume-based quotations, manufacturing availability, material specifications, truckload capacity, payment conditions, and phased construction site delivery expenses."
      },
      {
        name: "Current Bricks Market Rate Pune",
        description:
          "Evaluate prevailing brick market rates according to product categories, raw material costs, seasonal demand, manufacturing availability, and regional transportation expenses. Pune Brick Supplier assists customers with updated quotation enquiries and practical purchasing comparisons for suitable construction masonry products."
      }
    ],

    tableData: [
      ["Bricks Price in Pune"],
      ["Bricks Rate Per Piece Pune"],
      ["Bricks Price List Pune"],
      ["Red Bricks Price Pune"],
      ["Fly Ash Bricks Price Pune"],
      ["Clay Bricks Price Pune"],
      ["Cement Bricks Price Pune"],
      ["Concrete Bricks Price Pune"],
      ["AAC Blocks Price Pune"],
      ["CLC Blocks Price Pune"],
      ["Hollow Bricks Price Pune"],
      ["Solid Bricks Price Pune"],
      ["Bricks Wholesale Price Pune"],
      ["Bricks Factory Price Pune"],
      ["Bricks Price Today Pune"],
      ["Bricks Price Near Me Pune"],
      ["Bricks Price With Delivery Pune"],
      ["1000 Bricks Price Pune"],
      ["Bulk Bricks Price Pune"],
      ["Current Bricks Market Rate Pune"]
    ],

    whychoose: [
      {
        WhyChooseheading: "Product Wise Brick Price Comparisons Across Traditional Masonry And Modern Lightweight Construction Materials",
        WhyChoosedescription:
          "Pune Brick Supplier assists customers with individual pricing comparisons for red clay bricks, fly ash bricks, cement bricks, AAC blocks, and other masonry products. Product-wise quotations help buyers evaluate suitable construction materials according to specifications, purchasing quantities, and available budgets."
      },
      {
        WhyChooseheading: "Transparent Brick Quotation Breakdowns Including Material Rates Applicable Taxes Transportation And Unloading Expenses",
        WhyChoosedescription:
          "Evaluate complete brick purchasing quotations by reviewing individual material rates, applicable GST, transportation charges, loading expenses, and unloading requirements. Detailed commercial comparisons help homeowners and contractors identify additional procurement expenses and prepare realistic construction material budgets before placing orders."
      },
      {
        WhyChooseheading: "Customised Brick Purchasing Quotations For 1000 5000 10000 And Larger Construction Material Requirements",
        WhyChoosedescription:
          "Explore quantity-specific brick pricing enquiries for small residential projects, medium-scale commercial developments, and extensive construction requirements. Comparing quotations across different order volumes helps customers evaluate potential wholesale savings, transportation efficiency, material storage requirements, and overall procurement expenses."
      },
      {
        WhyChooseheading: "Current Brick Market Rate Enquiries Based On Seasonal Demand Raw Material Expenses And Manufacturing Availability",
        WhyChoosedescription:
          "Monitor relevant brick purchasing considerations including seasonal construction demand, cement expenses, clay availability, manufacturing schedules, and transportation costs. Requesting updated quotations before procurement helps customers account for market fluctuations and avoid relying on outdated construction material price estimates."
      },
      {
        WhyChooseheading: "Per Piece Per Square Foot And Per Cubic Metre Masonry Cost Comparisons For Accurate Construction Budgeting",
        WhyChoosedescription:
          "Compare masonry products using appropriate purchasing and installation measurement units rather than individual brick prices alone. Evaluating actual wall coverage, masonry volume, mortar consumption, labour requirements, and material wastage helps customers calculate comparable construction costs across different brick categories."
      },
      {
        WhyChooseheading: "Location Specific Brick Delivery Price Evaluation Across Pune PCMC And Surrounding Construction Development Areas",
        WhyChoosedescription:
          "Assess brick purchasing quotations according to construction site locations across Pune, Pimpri Chinchwad, Chakan, Wagholi, Hinjawadi, and surrounding development areas. Location-specific pricing comparisons consider transportation distances, vehicle accessibility, delivery quantities, and unloading arrangements to evaluate complete procurement expenses."
      },
      {
        WhyChooseheading: "Brick Quality Grade And Purchasing Rate Evaluation To Balance Material Performance With Construction Affordability",
        WhyChoosedescription:
          "Compare brick purchasing rates alongside verified compressive strength, dimensional consistency, water absorption, material composition, and approved construction specifications. Quality-based pricing evaluations help customers identify suitable masonry materials without compromising required building performance solely to obtain lower individual brick prices."
      },
      {
        WhyChooseheading: "Project Stage Wise Brick Purchasing And Price Validity Planning For Effective Construction Cash Flow Management",
        WhyChoosedescription:
          "Organise brick procurement according to construction progress, anticipated masonry consumption, quotation validity periods, payment conditions, and scheduled material deliveries. Stage-wise purchasing comparisons help builders manage construction cash flow, avoid unnecessary inventory accumulation, and evaluate changing material prices throughout project development."
      }
    ]
  };


const faqData = [
    {
      question: "How is the Bricks Price in Pune calculated for different construction materials?",
      answer: "Brick rates vary according to material composition, product dimensions, manufacturing quality, strength grade, purchase volume, and transportation expenses.",
    },
    {
      question: "Planning a construction budget based on brick rates per piece?",
      answer: "Calculate the required brick quantity and consider individual material prices, mortar consumption, labour expenses, and delivery charges for accurate budgeting.",
    },
    {
      question: "Which brick varieties are available at competitive prices in Pune?",
      answer: "Pune Brick Supplier handles price enquiries for fly ash bricks, red clay bricks, cement bricks, paving blocks, AAC blocks, and Siporex blocks.",
    },
    {
      question: "What is the difference between factory brick prices and retail market rates?",
      answer: "Factory-level rates may exclude intermediary margins, while retail prices can include inventory handling, storage expenses, distribution costs, and dealer margins.",
    },
    {
      question: "Ordering 5000 bricks for a large residential construction project?",
      answer: "Bulk purchase quotations can be discussed according to brick specifications, required quantities, available stock, and construction site delivery arrangements.",
    },
    {
      question: "Why are construction block prices different from standard brick prices?",
      answer: "Construction blocks generally differ in dimensions, material density, manufacturing technology, and raw material consumption, which influence their individual prices.",
    },
    {
      question: "Can purchasing bricks from nearby suppliers reduce the total material cost?",
      answer: "Local procurement may reduce transportation expenses and simplify delivery arrangements depending on supplier location, order volume, and vehicle availability.",
    },
    {
      question: "Does brick thickness influence the final purchase quotation?",
      answer: "Different brick thicknesses require varying quantities of raw materials and manufacturing resources, affecting production costs and individual selling prices.",
    },
    {
      question: "Should builders request separate quotations for bricks and transportation?",
      answer: "Detailed quotations covering material rates, delivery charges, loading expenses, unloading costs, and applicable taxes help builders compare total purchasing expenses.",
    },
    {
      question: "Where can customers enquire about the latest brick market rates in Pune?",
      answer: "Contact Pune Brick Supplier with your preferred brick category, dimensions, estimated quantity, construction budget, and delivery address to request an updated price quotation.",
    },
  ];

  const testimonials = [
    {
      id: 1,
      name: "Mr. Akash Shelke",
      feedback: "Preparing the material budget for our bungalow construction required comparing different brick rates. Pune Brick Supplier provided helpful guidance regarding bulk pricing and overall procurement expenses.",
      rating: 5,
    },
    {
      id: 2,
      name: "Mrs. Radhika Jagtap",
      feedback: "We compared fly ash bricks and AAC block prices for our commercial property. The information about material quantities, dimensions, and delivery costs helped simplify our purchasing decisions.",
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
  "name": "Bricks Price in Pune",
  "image": "https://www.punebricksupplier.com/assets/images/bricks-price-in-pune.webp",
  "description": "Plan your construction expenditure by comparing different brick and block pricing options with Pune Bricks Suppliers. Explore per-piece rates and bulk purchase quotations for Red Clay Bricks, Fly Ash Bricks, Clay Bricks, Cement Bricks, AAC Blocks, Siporex Blocks and Paving Blocks. Material costs may vary according to brick dimensions, product grade, manufacturing sources, order quantities and transportation expenses. Homeowners, builders and contractors can request updated brick price lists, wholesale quotations and construction material delivery estimates across Pune and Pimpri Chinchwad.",
  "brand": {
    "@type": "Brand",
    "name": "Pune Bricks Suppliers"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "22579"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "url": "https://www.punebricksupplier.com/bricks-price-in-pune"
  }
};



  return (
    <div>

<Helmet>
  <title>Bricks Price in Pune | Construction Brick and Block Rate Comparison for Budget Planning and Bulk Material Purchasing | +91 9075153184</title>

  <meta
    name="description"
    content="Check Bricks Price in Pune for Red Bricks, Fly Ash Bricks, Clay Bricks, Cement Bricks and AAC Blocks. Enquire about wholesale rates. Call +91 9075153184."
  />

  <meta
    name="keywords"
    content="Bricks Price in Pune, Bricks Rate Per Piece Pune, Bricks Price List Pune, Red Bricks Price Pune, Fly Ash Bricks Price Pune, Clay Bricks Price Pune, Cement Bricks Price Pune, Concrete Bricks Price Pune, AAC Blocks Price Pune"
  />

  <link
    rel="canonical"
    href="https://www.punebricksupplier.com/bricks-price-in-pune"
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
              <img src='/images/keyword/33.jpg' alt='img' className='img-fluid' />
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

export default BricksPriceInPune;