import PageTitle from "../components/PageTitle";
import PageLoader from "../components/PageLoader";
import GalleryComponent from "../components/GalleryComponent";
import { baseImageUrl } from "../utils/Utils";
const GalleryLiberia = () => {
  
  return (
    <>
      <PageTitle label="LIBERIA 2024" />
      <GalleryComponent url={`${baseImageUrl}process.php?liberia2024=true`} title="LIBERIA INTERNATIONAL CONFERENCE 2024" />


    </>
  );
};

export default GalleryLiberia;
