import PageTitle from "../components/PageTitle";
import PageLoader from "../components/PageLoader";
import GalleryComponent from "../components/GalleryComponent";
import { baseImageUrl } from "../utils/Utils";
const GalleryTexas = () => {
  return (
    <>
      <PageTitle label="Celebrating Jesus in Dallas Texas, USA" />
      <GalleryComponent
        url={`${baseImageUrl}process.php?texas=true`}
        title=""
      />
      
    </>
  );
};

export default GalleryTexas;
