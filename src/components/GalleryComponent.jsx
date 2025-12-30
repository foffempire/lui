import React, { useState } from "react";
import { baseImageUrl } from "../utils/Utils";
import { useFetch } from "../hooks/useFetch";
import "../CustomLightbox.css";
import PageLoader from "./PageLoader";

const GalleryComponent = ({ url, title, subtitle = "" }) => {
  const { data, isLoading, error } = useFetch(url);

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
    <div>
      <section className="min-h-[95vh] py-16 bg-secondary">
        <div className="container mx-auto px-9 md:px-20 lg:px-20">
          <h2 className="text-xl md:text-2xl text-gray-800 mb-6 text-center py-4">
            {title}
          </h2>
          {subtitle && <p className="text-gray-500 pb-6">{subtitle}</p>}
          <div className="flex flex-col md:flex-row flex-wrap items-start justify-start gap-3">
            {data?.map((item, index) => (
              <div className="w-full md:w-[268px]" key={index}>
                <div className="bg-white">
                  <div className="w-full h-[400px] md:h-[268px]">
                    <img
                      src={baseImageUrl + item}
                      alt=""
                      className="w-full h-full object-cover cursor-pointer"
                      onClick={() => openLightbox(data, index)}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {isOpen && (
        <div className="lightbox-overlay" 
        // onClick={closeLightbox}
        >
          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="close-btn" onClick={closeLightbox}>
              ×
            </button>
            <img
              src={baseImageUrl + images[currentImage]}
              alt=""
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

      {isLoading && (
        <div
          className={`z-50 bg-white flex justify-center items-center w-[100%] h-[100vh] fixed left-0 top-0`}
        >
          <span className="pageloader"></span>
        </div>
      )}
    </div>
  );
};

export default GalleryComponent;
