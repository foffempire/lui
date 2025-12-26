import PageTitle from "../components/PageTitle";
import PageLoader from "../components/PageLoader";
import "../CustomLightbox.css";
import { useState } from "react";
const GalleryMain = () => {
  // Use import.meta.glob to dynamically import all images with specified extensions
  // The eager: true option ensures all images are loaded at build time, not lazily
  const ambassadorFolder = import.meta.glob(
    "../assets/older/ambassador/*.{png,jpg,jpeg,svg}",
    { eager: true, query: "?url", import: "default" }
  );
  const henryordination = import.meta.glob(
    "../assets/older/henryordination/*.{png,jpg,jpeg,svg}",
    { eager: true, query: "?url", import: "default" }
  );
  const moreFolder = import.meta.glob(
    "../assets/older/more/*.{png,jpg,jpeg,svg}",
    { eager: true, query: "?url", import: "default" }
  );

  // Convert the imported object into an array of image URLs
  const ambassadorURLs = Object.values(ambassadorFolder);
  const henryordinationURLs = Object.values(henryordination);
  const moreFolderURLs = Object.values(moreFolder);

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
      <PageTitle label="Main Gallery" />

      <section className="min-h-[95vh] py-16 bg-secondary">
        <div className="container mx-auto px-9 md:px-20 lg:px-20">
          <h2 className="text-xl md:text-2xl text-gray-800 mb-6 text-center py-4">
            AMBASSADOR AWARD PRESENTED TO BISHOP DR. HENRY A. GABRIEL PRINCE (10th of June, 2021)
          </h2>
          <p className="text-gray-500 pb-6">
Thanks to the College of Bishops, Apostle Clergy, Ministers USA for Awarding Bishop Dr. Henry A. Gabriel Prince an Ambassador Award. The Award was received by our Honorable LUI International Secretary General(Pastor Hope Samuel Udofia) on behalf of our LUI International President(Bishop Dr. Henry A. Gabriel Prince) as an “AMBASSADOR” in recognition of love and commitment to the kingdom investment and advancement towards United Nations Council College of Bishops, Apostles & Clergy USA. Glory be God Almighty!!</p>
          <div className="flex flex-col md:flex-row flex-wrap items-start justify-start gap-3">
            {ambassadorURLs.map((ambassadorURL, index) => (
              <div className="w-full md:w-[268px]" key={index}>
                <div className="bg-white">
                  <div className="w-full h-[400px] md:h-[268px]">
                    <img
                      src={ambassadorURL}
                      alt=""
                      className="w-full h-full object-cover"
                      onClick={() => openLightbox(ambassadorURLs,index)}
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
            All Ordination Photos of Bishop Dr. Henry A. Gabriel Prince Sr.
          </h2>
          <div className="flex flex-col md:flex-row flex-wrap items-start justify-start gap-3">
            {henryordinationURLs.map((henryordinationURL, index) => (
              <div className="w-full md:w-[268px]" key={index}>
                <div className="bg-white">
                  <div className="w-full h-[400px] md:h-[268px]">
                    <img
                      src={henryordinationURL}
                      alt=""
                      className="w-full h-full object-cover"
                      onClick={() => openLightbox(henryordinationURLs,index)}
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
            More
          </h2>
          <div className="flex flex-col md:flex-row flex-wrap items-start justify-start gap-3">
            {moreFolderURLs.map((moreFolderURL, index) => (
              <div className="w-full md:w-[268px]" key={index}>
                <div className="bg-white">
                  <div className="w-full h-[400px] md:h-[268px]">
                    <img
                      src={moreFolderURL}
                      alt=""
                      className="w-full h-full object-cover"
                      onClick={() => openLightbox(moreFolderURLs,index)}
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

export default GalleryMain;
