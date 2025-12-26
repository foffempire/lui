import PageTitle from "../components/PageTitle";
import PageLoader from "../components/PageLoader";
import "../CustomLightbox.css";
import { useState } from "react";
const Gallery2025 = () => {
  // Use import.meta.glob to dynamically import all images with specified extensions
  // The eager: true option ensures all images are loaded at build time, not lazily
  const bishop2025 = import.meta.glob(
    "../assets/2025/henry/*.{png,jpg,jpeg,svg}",
    { eager: true, query: "?url", import: "default" }
  );
  const jevan2025 = import.meta.glob(
    "../assets/2025/jevan/*.{png,jpg,jpeg,svg}",
    { eager: true, query: "?url", import: "default" }
  );

  // Convert the imported object into an array of image URLs
  const bishopUrls = Object.values(bishop2025);
  const jevanUrls = Object.values(jevan2025);

  const [isOpen, setIsOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const [images, setImages] = useState(0);

  const openLightbox = (imageArray,index) => {
    setImages(imageArray)
    setCurrentImage(index);
    setIsOpen(true);
  };

  const closeLightbox = () => {
    setIsOpen(false);
  };

  const goToNext = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const goToPrev = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <>
      <PageTitle label="2025 Round up" />

      <section className="min-h-[95vh] py-16 bg-secondary">
        <div className="container mx-auto px-9 md:px-20 lg:px-20">
          <h2 className="text-xl md:text-2xl text-gray-800 mb-6 text-center py-4">
            LUI INTERNATIONAL PRESIDENT (BISHOP DR. Henry A. Gabriel - Prince)
            BIRTHDAY PARTY ON THE 23RD OF NOVEMBER 2025.
          </h2>
          <div className="flex flex-col md:flex-row flex-wrap items-start justify-start gap-3">
            {bishopUrls.map((bishopUrl, index) => (
              <div className="w-full md:w-[268px]" key={index}>
                <div className="bg-white">
                  <div className="w-full h-[400px] md:h-[268px]">
                    <img
                      src={bishopUrl}
                      alt=""
                      className="w-full h-full object-cover"
                      onClick={() => openLightbox(bishopUrls,index)}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="min-h-[95vh] py-16 bg-secondary">
        <div className="container mx-auto px-9 md:px-20 lg:px-20">
          <h2 className="text-xl md:text-2xl text-gray-800 mb-6 text-center py-4">
            LUI INTERNATIONAL YOUTH BIRTHDAY PARTY (JEVAN GABRIEL PRINCE) on the
            16th of December 2025.
          </h2>
          <div className="flex flex-col md:flex-row flex-wrap items-start justify-start gap-3">
            {jevanUrls.map((jevanUrl, index) => (
              <div className="w-full md:w-[268px]" key={index}>
                <div className="bg-white">
                  <div className="w-full h-[400px] md:h-[268px]">
                    <img
                      src={jevanUrl}
                      alt=""
                      className="w-full h-full object-cover"
                      onClick={() => openLightbox(jevanUrls,index)}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {isOpen && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="close-btn" onClick={closeLightbox}>
              ×
            </button>
            <img
              src={images[currentImage]}
              alt=''
              className="lightbox-image"
            />
            <div className="lightbox-controls">
              <button onClick={goToPrev} className="nav-btn">
                ←
              </button>
              <span className="image-counter">
                {currentImage + 1} / {images.length}
              </span>
              <button onClick={goToNext} className="nav-btn">
                →
              </button>
            </div>
          </div>
        </div>
      )}
      <PageLoader />
    </>
  );
};

export default Gallery2025;
