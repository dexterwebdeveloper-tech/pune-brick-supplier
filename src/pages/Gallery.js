import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import "./Gallery.css";

const galleryImages = [
  {
    id: 1,
    image: "/images/gallery/1.jpg",
    title: "Pune Brick Supplier Gallery 1",
  },
  {
    id: 2,
    image: "/images/gallery/2.jpg",
    title: "Pune Brick Supplier Gallery 2",
  },
  {
    id: 3,
    image: "/images/gallery/3.jpg",
    title: "Pune Brick Supplier Gallery 3",
  },
  {
    id: 4,
    image: "/images/gallery/4.jpg",
    title: "Pune Brick Supplier Gallery 4",
  },
  {
    id: 5,
    image: "/images/gallery/5.jpg",
    title: "Pune Brick Supplier Gallery 5",
  },
  {
    id: 6,
    image: "/images/gallery/6.jpeg",
    title: "Pune Brick Supplier Gallery 6",
  },
  {
    id: 7,
    image: "/images/gallery/7.jpeg",
    title: "Pune Brick Supplier Gallery 7",
  },
  {
    id: 8,
    image: "/images/gallery/8.jpeg",
    title: "Pune Brick Supplier Gallery 8",
  },
  {
    id: 9,
    image: "/images/gallery/9.jpeg",
    title: "Pune Brick Supplier Gallery 9",
  },
  {
    id: 10,
    image: "/images/gallery/10.jpeg",
    title: "Pune Brick Supplier Gallery 10",
  },
  {
    id: 11,
    image: "/images/gallery/11.jpeg",
    title: "Pune Brick Supplier Gallery 11",
  },
  {
    id: 12,
    image: "/images/gallery/12.jpeg",
    title: "Pune Brick Supplier Gallery 12",
  },
  {
    id: 13,
    image: "/images/gallery/13.jpeg",
    title: "Pune Brick Supplier Gallery 13",
  },
  {
    id: 14,
    image: "/images/gallery/14.jpeg",
    title: "Pune Brick Supplier Gallery 14",
  },
];

const Gallery = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const touchStart = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocus = useRef(null);
  const lightboxRef = useRef(null);
  const thumbnailRefs = useRef([]);

  const isOpen = activeIndex !== null;

  /* OPEN GALLERY */

  const openGallery = (index) => {
    previousFocus.current = document.activeElement;
    setActiveIndex(index);
    setIsPlaying(false);
  };

  /* CLOSE GALLERY */

  const closeGallery = () => {
    setActiveIndex(null);
    setIsPlaying(false);
  };

  /* NEXT IMAGE */

  const nextImage = () => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev + 1) % galleryImages.length
    );
  };

  /* PREVIOUS IMAGE */

  const prevImage = () => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + galleryImages.length) %
          galleryImages.length
    );
  };

  /* KEYBOARD NAVIGATION */

  useEffect(() => {
    if (!isOpen) return;

    const oldOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        closeGallery();
      }

      if (e.key === "ArrowRight") {
        e.preventDefault();
        nextImage();
      }

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevImage();
      }

      if (e.key === "Tab") {
        const buttons =
          lightboxRef.current?.querySelectorAll(
            "button:not([disabled])"
          );

        if (!buttons?.length) return;

        const first = buttons[0];
        const last = buttons[buttons.length - 1];

        if (
          e.shiftKey &&
          document.activeElement === first
        ) {
          e.preventDefault();
          last.focus();
        } else if (
          !e.shiftKey &&
          document.activeElement === last
        ) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = oldOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

      previousFocus.current?.focus();
    };
  }, [isOpen]);

  /* AUTOMATIC SLIDESHOW */

  useEffect(() => {
    if (!isPlaying || !isOpen) return;

    const timer = setInterval(() => {
      nextImage();
    }, 3000);

    return () => clearInterval(timer);
  }, [isPlaying, isOpen]);

  /* ACTIVE THUMBNAIL SCROLL */

  useEffect(() => {
    if (activeIndex === null) return;

    thumbnailRefs.current[activeIndex]?.scrollIntoView({
      behavior: "auto",
      block: "nearest",
      inline: "nearest",
    });
  }, [activeIndex]);

  /* MOBILE SWIPE */

  const handleTouchStart = (e) => {
    touchStart.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStart.current === null) return;

    const touchEnd = e.changedTouches[0].clientX;
    const distance = touchStart.current - touchEnd;

    if (distance > 50) {
      nextImage();
    } else if (distance < -50) {
      prevImage();
    }

    touchStart.current = null;
  };

  return (
    <section className="pbs-gallery-section">
      <div className="container">

        {/* SECTION HEADING */}

        <div className="pbs-gallery-heading">

          <span className="pbs-gallery-label">
            <i className="fas fa-images"></i>
            OUR PHOTO GALLERY
          </span>

          <h2>
            Pune Brick Supplier <span>Gallery</span>
          </h2>

          <div className="pbs-gallery-line">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <p>
            Explore our collection of bricks, construction
            materials, building products and material supply
            activities at Pune Brick Supplier.
          </p>

        </div>

        {/* GALLERY TOP BAR */}

        <div className="pbs-gallery-topbar">

          <div className="pbs-gallery-topbar-left">

            <div className="pbs-gallery-topbar-icon">
              <i className="fas fa-camera"></i>
            </div>

            <div>
              <h3>Our Photo Collection</h3>

              <p>
                Click on any image to view full size
              </p>
            </div>

          </div>

          <span className="pbs-gallery-count">
            <i className="fas fa-images"></i>
            {galleryImages.length} Photos
          </span>

        </div>

        {/* GALLERY IMAGE GRID */}

        <div className="row g-3 pbs-gallery-row">

          {galleryImages.map((item, index) => (

            <div
              className="col-12 col-md-4"
              key={item.id}
            >

              <button
                type="button"
                className="pbs-gallery-card"
                onClick={() => openGallery(index)}
                aria-label={`View ${item.title}`}
              >

                <div className="pbs-gallery-image">

                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                  />

                  <span className="pbs-gallery-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="pbs-gallery-overlay">

                    <span className="pbs-gallery-zoom">
                      <i className="fas fa-search-plus"></i>
                    </span>

                    <span className="pbs-gallery-view">
                      View Image
                    </span>

                  </div>

                </div>

                <div className="pbs-gallery-card-footer">

                  <span>
                    <i className="fas fa-image"></i>
                    {item.title}
                  </span>

                  <i className="fas fa-expand-alt"></i>

                </div>

              </button>

            </div>

          ))}

        </div>

        {/* CONTACT INFORMATION */}

        <div className="pbs-gallery-bottom">

          <div className="pbs-gallery-bottom-left">

            <div className="pbs-gallery-bottom-icon">
              <i className="fas fa-cubes"></i>
            </div>

            <div>

              <h4>Pune Brick Supplier</h4>

              <p>
                Stronger Builds • Brighter Tomorrow
              </p>

            </div>

          </div>

          <div className="pbs-gallery-contact">

            <a
              href="tel:+919075153184"
              className="pbs-gallery-call"
            >
              <i className="fas fa-phone-alt"></i>
              +91 9075153184
            </a>

            <a
              href="https://wa.me/919075153184"
              target="_blank"
              rel="noopener noreferrer"
              className="pbs-gallery-whatsapp"
            >
              <i className="fab fa-whatsapp"></i>
              WhatsApp
            </a>

          </div>

        </div>

      </div>

      {/* FULL SCREEN LIGHTBOX */}

      {isOpen &&
        createPortal(

          <div
            className="pbs-gallery-lightbox"
            ref={lightboxRef}
            role="dialog"
            aria-modal="true"
            aria-label="Pune Brick Supplier Photo Gallery"
            onClick={closeGallery}
          >

            {/* LIGHTBOX HEADER */}

            <div
              className="pbs-lightbox-header"
              onClick={(e) => e.stopPropagation()}
            >

              <div className="pbs-lightbox-brand">

                <i className="fas fa-images"></i>

                <div>

                  <strong>Pune Brick Supplier</strong>

                  <span>Photo Gallery</span>

                </div>

              </div>

              <div className="pbs-lightbox-controls">

                <span
                  className="pbs-lightbox-counter"
                  aria-live="polite"
                >
                  {activeIndex + 1} / {galleryImages.length}
                </span>

                {/* PLAY AND PAUSE */}

                <button
                  type="button"
                  className="pbs-lightbox-control"
                  onClick={() =>
                    setIsPlaying((prev) => !prev)
                  }
                  title={
                    isPlaying
                      ? "Pause Slideshow"
                      : "Play Slideshow"
                  }
                  aria-label={
                    isPlaying
                      ? "Pause slideshow"
                      : "Play slideshow"
                  }
                >

                  <i
                    className={`fas ${
                      isPlaying ? "fa-pause" : "fa-play"
                    }`}
                  ></i>

                </button>

                {/* CLOSE BUTTON */}

                <button
                  ref={closeButtonRef}
                  type="button"
                  className="pbs-lightbox-close"
                  onClick={closeGallery}
                  title="Close Gallery"
                  aria-label="Close gallery"
                >
                  <i className="fas fa-times"></i>
                </button>

              </div>

            </div>

            {/* MAIN IMAGE SLIDER */}

            <div
              className="pbs-lightbox-main"
              onClick={(e) => e.stopPropagation()}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={() => {
                touchStart.current = null;
              }}
            >

              {/* PREVIOUS IMAGE */}

              <button
                type="button"
                className="pbs-lightbox-arrow pbs-lightbox-prev"
                onClick={prevImage}
                aria-label="Previous image"
              >
                <i className="fas fa-chevron-left"></i>
              </button>

              {/* CURRENT IMAGE */}

              <div className="pbs-lightbox-image-wrap">

                <img
                  key={activeIndex}
                  src={galleryImages[activeIndex].image}
                  alt={galleryImages[activeIndex].title}
                  className="pbs-lightbox-image"
                  draggable={false}
                />

              </div>

              {/* NEXT IMAGE */}

              <button
                type="button"
                className="pbs-lightbox-arrow pbs-lightbox-next"
                onClick={nextImage}
                aria-label="Next image"
              >
                <i className="fas fa-chevron-right"></i>
              </button>

            </div>

            {/* IMAGE TITLE */}

            <div
              className="pbs-lightbox-caption"
              onClick={(e) => e.stopPropagation()}
            >

              <h4>
                {galleryImages[activeIndex].title}
              </h4>

              <p>
                Swipe or use arrow buttons to view more images
              </p>

            </div>

            {/* THUMBNAIL SLIDER */}

            <div
              className="pbs-lightbox-thumbnails"
              onClick={(e) => e.stopPropagation()}
            >

              {galleryImages.map((item, index) => (

                <button
                  type="button"
                  key={item.id}
                  ref={(el) => {
                    thumbnailRefs.current[index] = el;
                  }}
                  className={`pbs-lightbox-thumb ${
                    activeIndex === index
                      ? "pbs-thumb-active"
                      : ""
                  }`}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`View ${item.title}`}
                  aria-current={activeIndex === index}
                >

                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                  />

                  <span>
                    {index + 1}
                  </span>

                </button>

              ))}

            </div>

          </div>,

          document.body
        )}

    </section>
  );
};

export default Gallery;