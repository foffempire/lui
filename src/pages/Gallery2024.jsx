import PageTitle from "../components/PageTitle";
import PageLoader from "../components/PageLoader";
import GalleryComponent from "../components/GalleryComponent";
import { baseImageUrl } from "../utils/Utils";

const Gallery2024 = () => {
  
  return (
    <>
      <PageTitle label="2024 Round up" />
      <GalleryComponent url={`${baseImageUrl}process.php?bishopbday2024=true`} title="LUI INTERNATIONAL PRESIDENT Birthday 🎂 2024" />
      <GalleryComponent url={`${baseImageUrl}process.php?accident=true`} title="Bishop Prince & other LUI members survived a tragic accident enroute from Liberia 🇱🇷 to Ivory Coast on the 25th of November 2024. Thank God for Life." />
      <GalleryComponent url={`${baseImageUrl}process.php?jevanbday2024=true`} title="LUI LONDON Jevan Prince 15th Years Birthday" />
      
    </>
  );
};

export default Gallery2024;
