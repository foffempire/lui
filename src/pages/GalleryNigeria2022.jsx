import PageTitle from "../components/PageTitle";
import PageLoader from "../components/PageLoader";
import "../CustomLightbox.css";
import { useState } from "react";
import GalleryComponent from "../components/GalleryComponent";
import { baseImageUrl } from "../utils/Utils";
const GalleryNigeria2022 = () => {

  return (
    <>
      <PageTitle label="Nigeria Conference 2022" />

      <GalleryComponent url={`${baseImageUrl}process.php?nigeria2022=true`} title="" />

    </>
  );
};

export default GalleryNigeria2022;
