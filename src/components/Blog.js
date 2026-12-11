
// import React from "react";

// const Blog = () => {

//   const blogs = [
//     {
//       image: "/images/blog/01.webp",
//       category: "Construction",
//       date: "10 Nov 2025",
//       comments: 45,
//       title: "Top Construction Trends of Renovation 2025",
//       delay: "100",
//     },
//     {
//       image: "/images/blog/02.webp",
//       category: "Construction",
//       date: "15 Nov 2025",
//       comments: 30,
//       title: "Innovative Building Materials for Modern Homes",
//       delay: "300",
//     },
//   ];

//   return (
//     <section className="tmp-blog-area tmp-section-gap">
//       <div className="container-3">

//         {/* BLOG HEADER */}
//         <div className="blog-title-area d-flex justify-content-between align-items-center">

//           <div className="section-title-area">

//             <p
//               className="pre-title"
//               data-sal="slide-up"
//               data-sal-duration="800"
//               data-sal-delay="100"
//             >
//               Our Recent Blog
//             </p>

//             <h2
//               className="section-title mb--0 tmp-title-split"
//               data-sal="slide-up"
//               data-sal-duration="800"
//               data-sal-delay="300"
//             >
//               Our latest Blog
//             </h2>

//           </div>

//           {/* VIEW ALL BUTTON */}
//           <div
//             className="button-area"
//             data-sal="slide-up"
//             data-sal-duration="800"
//             data-sal-delay="500"
//           >
//             <a
//               href="blog.html"
//               className="tmp-btn btn-primary hover-icon-reverse"
//             >
//               <span className="icon-reverse-wrapper">

//                 <span className="btn-text">
//                   View All News
//                 </span>

//                 <span className="btn-icon">
//                   <i className="fa-solid fa-arrow-right"></i>
//                 </span>

//                 <span className="btn-icon">
//                   <i className="fa-solid fa-arrow-right"></i>
//                 </span>

//               </span>
//             </a>
//           </div>

//         </div>

//         {/* BLOG CARDS */}
//         <div className="section-inner mt--60 mt_md--40 mt_sm--30">
//           <div className="row g-5">

//             {blogs.map((blog, index) => (
//               <div
//                 className="col-xl-6"
//                 key={index}
//                 data-sal="slide-up"
//                 data-sal-duration="800"
//                 data-sal-delay={blog.delay}
//               >

//                 <div className="blog-card-style-one">

//                   {/* BLOG IMAGE */}
//                   <div className="image-area">

//                     <a href="blog-details.html">
//                       <img
//                         src={blog.image}
//                         width="278"
//                         alt={blog.title}
//                       />
//                     </a>

//                     <span className="tag">
//                       {blog.category}
//                     </span>

//                   </div>

//                   {/* BLOG CONTENT */}
//                   <div className="content-area">

//                     <div className="text">

//                       {/* BLOG META */}
//                       <ul className="blog-meta">

//                         <li>
//                           <i className="fa-regular fa-clock"></i>
//                           <p>{blog.date}</p>
//                         </li>

//                         <li>
//                           <svg
//                             width="15"
//                             height="15"
//                             viewBox="0 0 15 15"
//                             fill="none"
//                             xmlns="http://www.w3.org/2000/svg"
//                           >
//                             <path
//                               d="M13.2227 0.75C13.7331 0.768229 14.1523 0.941406 14.4805 1.26953C14.7904 1.59766 14.9544 1.9987 14.9727 2.47266V10.3203C14.9544 10.8125 14.7812 11.2227 14.4531 11.5508C14.125 11.8789 13.7148 12.043 13.2227 12.043H9.28516L5.86719 14.6133C5.75781 14.6862 5.64844 14.6953 5.53906 14.6406C5.42969 14.5859 5.36589 14.4857 5.34766 14.3398V12.043H2.72266C2.23047 12.043 1.82031 11.8789 1.49219 11.5508C1.16406 11.2227 0.990885 10.8125 0.972656 10.3203V2.47266C0.990885 1.9987 1.16406 1.59766 1.49219 1.26953C1.82031 0.941406 2.23047 0.768229 2.72266 0.75H13.2227ZM13.6875 10.375V2.5C13.6693 2.22656 13.5234 2.08073 13.25 2.0625H2.75C2.47656 2.08073 2.33073 2.22656 2.3125 2.5V10.375C2.33073 10.6484 2.47656 10.7943 2.75 10.8125H6.6875V12.4531L8.875 10.8125H13.25C13.5234 10.7943 13.6693 10.6484 13.6875 10.375Z"
//                               fill="#717580"
//                             />
//                           </svg>

//                           <p>Comments({blog.comments})</p>
//                         </li>

//                       </ul>

//                       {/* BLOG TITLE */}
//                       <h3 className="blog-title">
//                         <a href="blog-details.html">
//                           {blog.title}
//                         </a>
//                       </h3>

//                     </div>

//                     {/* READ MORE BUTTON */}
//                     <div className="button-area">

//                       <a
//                         href="blog-details.html"
//                         className="tmp-btn btn-border hover-icon-reverse btn-md"
//                       >
//                         <span className="icon-reverse-wrapper">

//                           <span className="btn-text">
//                             Read More
//                           </span>

//                           <span className="btn-icon">
//                             <i className="fa-solid fa-arrow-right"></i>
//                           </span>

//                           <span className="btn-icon">
//                             <i className="fa-solid fa-arrow-right"></i>
//                           </span>

//                         </span>
//                       </a>

//                     </div>

//                   </div>
//                 </div>

//               </div>
//             ))}

//           </div>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default Blog;










import React from "react";
import { Link } from "react-router-dom";
import "./Blog.css";

/* =====================================
   INLINE SVG ICONS
===================================== */

const BlogIcon = ({ name, size = 18 }) => {
  const icons = {
    arrow: (
      <path d="M4 12h16M14 6l6 6-6 6" />
    ),

    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M7 2v6M17 2v6M3 11h18" />
      </>
    ),

    user: (
      <>
        <circle cx="12" cy="7" r="4" />
        <path d="M4 22v-3a8 8 0 0 1 16 0v3" />
      </>
    ),

    bricks: (
      <>
        <rect x="2" y="3" width="20" height="18" rx="1" />
        <path d="M2 9h20M2 15h20M8 3v6M16 3v6M12 9v6M8 15v6M16 15v6" />
      </>
    ),

    book: (
      <>
        <path d="M12 7C8 3 4 3 2 4v16c4-1 7 0 10 2 3-2 6-3 10-2V4c-2-1-6-1-10 3Z" />
        <path d="M12 7v15" />
      </>
    ),

    location: (
      <>
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
  };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name] || icons.book}
    </svg>
  );
};

/* =====================================
   BLOG DATA
===================================== */

const blogs = [
  {
    id: 1,
    image: "/images/keyword/1.jpg",
    category: "Bricks Suppliers",
    title: "Bricks Suppliers in Pune",
    author: "Pune Brick Supplier",
    location: "Pune & PCMC",
    description:
      "Explore a wide range of construction bricks, including Fly Ash Bricks, Clay Bricks, Red Clay Bricks and Cement Bricks for residential, commercial and industrial construction projects in Pune.",
    link: "/bricks-suppliers-in-pune",
    tags: [
      "Construction Bricks",
      "Wholesale Supply",
      "Bulk Orders",
    ],
  },

  {
    id: 2,
    image: "/images/keyword/2.jpg",
    category: "Brick Manufacturers",
    title: "Brick Manufacturers in Pune",
    author: "Pune Brick Supplier",
    location: "Pune & PCMC",
    description:
      "Discover different types of manufactured bricks and modern building materials in Pune. Learn about material selection, brick specifications and suitable products for your construction requirements.",
    link: "/brick-manufacturers-in-pune",
    tags: [
      "Building Materials",
      "Brick Manufacturing",
      "Construction Supply",
    ],
  },
];

/* =====================================
   MAIN BLOG COMPONENT
===================================== */

const Blog = () => {
  return (
    <section className="pbs-blog-section">

      <div className="container">

        {/* BLOG HEADER */}

        <div className="pbs-blog-header">

          <div className="pbs-blog-heading">

            <div className="pbs-blog-label">

              <BlogIcon name="book" size={17} />

              <span>OUR LATEST ARTICLES</span>

            </div>

            <h2>
              Bricks & Building
              <span> Material Insights</span>
            </h2>

            <p>
              Explore useful information about construction bricks,
              building materials, wholesale supply and modern
              construction requirements in Pune.
            </p>

          </div>

          {/* VIEW ALL BLOGS */}

          <Link
            to="/blog"
            className="pbs-blog-view-btn"
          >

            <span>View All Blogs</span>

            <BlogIcon name="arrow" size={20} />

          </Link>

        </div>

        {/* BLOG CARDS */}

        <div className="row g-3 pbs-blog-row">

          {blogs.map((blog) => (

            <div
              className="col-12 col-md-6"
              key={blog.id}
            >

              <article className="pbs-blog-card">

                {/* BLOG IMAGE */}

                <div className="pbs-blog-image-area">

                  <Link
                    to={blog.link}
                    className="pbs-blog-image-link"
                    aria-label={blog.title}
                  >

                    <img
                      src={blog.image}
                      alt={blog.title}
                      loading="lazy"
                    />

                  </Link>

                  <span className="pbs-blog-category">

                    <BlogIcon
                      name="bricks"
                      size={15}
                    />

                    {blog.category}

                  </span>

                  <span className="pbs-blog-number">
                    {String(blog.id).padStart(2, "0")}
                  </span>

                </div>

                {/* BLOG CONTENT */}

                <div className="pbs-blog-content">

                  {/* BLOG META */}

                  <div className="pbs-blog-meta">

                    <span>

                      <BlogIcon
                        name="user"
                        size={14}
                      />

                      {blog.author}

                    </span>

                    <span>

                      <BlogIcon
                        name="location"
                        size={14}
                      />

                      {blog.location}

                    </span>

                  </div>

                  {/* BLOG TITLE */}

                  <h3 className="pbs-blog-title">

                    <Link to={blog.link}>
                      {blog.title}
                    </Link>

                  </h3>

                  <div className="pbs-blog-title-line"></div>

                  {/* DESCRIPTION */}

                  <p className="pbs-blog-description">
                    {blog.description}
                  </p>

                  {/* BLOG TAGS */}

                  <div className="pbs-blog-tags">

                    {blog.tags.map((tag) => (

                      <span key={tag}>
                        {tag}
                      </span>

                    ))}

                  </div>

                  {/* BLOG FOOTER */}

                  <div className="pbs-blog-footer">

                    <span className="pbs-blog-guide">

                      <BlogIcon
                        name="book"
                        size={16}
                      />

                      Material Guide

                    </span>

                    <Link
                      to={blog.link}
                      className="pbs-blog-read-btn"
                      aria-label={`Read more about ${blog.title}`}
                    >

                      Read More

                      <span>

                        <BlogIcon
                          name="arrow"
                          size={17}
                        />

                      </span>

                    </Link>

                  </div>

                </div>

              </article>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Blog;