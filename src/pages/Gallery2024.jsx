import PageTitle from "../components/PageTitle";
import PageLoader from "../components/PageLoader";
import { useState } from "react";

const Gallery2024 = () => {
  // Use import.meta.glob to dynamically import all images with specified extensions
  // The eager: true option ensures all images are loaded at build time, not lazily
  const birthday2024 = import.meta.glob(
    "../assets/2024/birthday/*.{png,jpg,jpeg,svg}",
    { eager: true, query: "?url", import: "default" }
  );

  const accident = import.meta.glob(
    "../assets/2024/accident/*.{png,jpg,jpeg,svg}",
    { eager: true, query: "?url", import: "default" }
  );
  
  const jevan = import.meta.glob(
    "../assets/2024/jevan/*.{png,jpg,jpeg,svg}",
    { eager: true, query: "?url", import: "default" }
  );

  // Convert the imported object into an array of image URLs
  const imageUrls = Object.values(birthday2024);
  const accidentUrls = Object.values(accident);
  const jevanUrls = Object.values(jevan);


  const [isOpen, setIsOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const [images, setImages] = useState(0);

  const openLightbox = (imageArray, index) => {
    setImages(imageArray);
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
      <PageTitle label="2024 Round up" />

      <section className="min-h-[95vh] py-16 bg-secondary">
        <div className="container mx-auto px-9 md:px-20 lg:px-20">
          <h2 className="text-xl md:text-2xl text-gray-800 mb-6 text-center py-4 uppercase">
            LUI INTERNATIONAL PRESIDENT Birthday 🎂 2024
          </h2>
          <div className="flex flex-col md:flex-row flex-wrap items-start justify-start gap-3">
            {imageUrls.map((imageUrl, index) => (
              <div className="w-full md:w-[268px]" key={index}>
                <div className="bg-white">
                  <div className="w-full h-[400px] md:h-[268px]">
                    <img
                      src={imageUrl}
                      alt=""
                      className="w-full h-full object-cover"
                      onClick={() => openLightbox(imageUrls, index)}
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
          <h2 className="text-xl md:text-2xl text-gray-800 mb-6 text-center py-4 uppercase">
            Bishop Prince & other LUI members survived a tragic accident enroute from Liberia 🇱🇷 to Ivory Coast on the 25th of November 2024. Thank God for Life.
          </h2>
          <div className="flex flex-col md:flex-row flex-wrap items-start justify-start gap-3">
            {accidentUrls.map((accidentUrl, index) => (
              <div className="w-full md:w-[268px]" key={index}>
                <div className="bg-white">
                  <div className="w-full h-[400px] md:h-[268px]">
                    <img
                      src={accidentUrl}
                      alt=""
                      className="w-full h-full object-cover"
                      onClick={() => openLightbox(accidentUrls, index)}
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
          <h2 className="text-xl md:text-2xl text-gray-800 mb-6 text-center py-4 uppercase">
            LUI LONDON Jevan Prince 15th Years Birthday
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
                      onClick={() => openLightbox(jevanUrls, index)}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>



{/* CustomLightboxGallery */}
      {isOpen && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="close-btn" onClick={closeLightbox}>
              ×
            </button>
            <img src={images[currentImage]} alt="" className="lightbox-image" />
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

export default Gallery2024;
