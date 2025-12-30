import PageTitle from "../components/PageTitle";
import PageLoader from "../components/PageLoader";
import GalleryComponent from "../components/GalleryComponent";
import { baseImageUrl } from "../utils/Utils";
const GalleryEvents = () => {

  return (
    <>
      <PageTitle label="Event Gallery" />

      <GalleryComponent url={`${baseImageUrl}process.php?event=true`} title="" />
      

    </>
  );
};

export default GalleryEvents;
