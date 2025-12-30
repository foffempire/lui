import PageTitle from "../components/PageTitle";
import PageLoader from "../components/PageLoader";
import { baseImageUrl } from "../utils/Utils";
import GalleryComponent from "../components/GalleryComponent";
const GalleryAwards = () => {

  return (
    <>
      <PageTitle label="Awards Gallery" />

      <GalleryComponent url={`${baseImageUrl}process.php?awards=true`} title="" />


    </>
  );
};

export default GalleryAwards;
