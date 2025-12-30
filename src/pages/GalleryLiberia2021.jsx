import PageTitle from "../components/PageTitle";
import PageLoader from "../components/PageLoader";
import GalleryComponent from "../components/GalleryComponent";
import { baseImageUrl } from "../utils/Utils";
const GalleryLiberia2021 = () => {
  return (
    <>
      <PageTitle label="LUI Conference 2021, Liberia" />

      <GalleryComponent url={`${baseImageUrl}process.php?liberia2021=true`} title="" />

    </>
  );
};

export default GalleryLiberia2021;
