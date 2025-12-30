import PageTitle from "../components/PageTitle";
import PageLoader from "../components/PageLoader";
import GalleryComponent from "../components/GalleryComponent";
import { baseImageUrl } from "../utils/Utils";
const GalleryOrdination2022 = () => {

  return (
    <>
      <PageTitle label="Ordination Ceremony 2022" />

      <GalleryComponent url={`${baseImageUrl}process.php?ordination2022=true`} title="" />

    </>
  );
};

export default GalleryOrdination2022;
