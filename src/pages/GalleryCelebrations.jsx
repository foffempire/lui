import PageTitle from "../components/PageTitle";
import PageLoader from "../components/PageLoader";
import { baseImageUrl } from "../utils/Utils";
import GalleryComponent from "../components/GalleryComponent";
const GalleryCelebrations = () => {

  return (
    <>
      <PageTitle label="LUI celerations" />
      
      <GalleryComponent url={`${baseImageUrl}process.php?celebration=true`} title="" />


    </>
  );
};

export default GalleryCelebrations;
