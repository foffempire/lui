import PageTitle from "../components/PageTitle";
import PageLoader from "../components/PageLoader";
import GalleryComponent from "../components/GalleryComponent";
import { baseImageUrl } from "../utils/Utils";
const GalleryVisa = () => {
  
  return (
    <>
      <PageTitle label="Visa Travelling Program" />

      <GalleryComponent url={`${baseImageUrl}process.php?visa=true`} title="" />

    </>
  );
};

export default GalleryVisa;
