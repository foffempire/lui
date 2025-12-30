import PageTitle from "../components/PageTitle";
import PageLoader from "../components/PageLoader";
import GalleryComponent from "../components/GalleryComponent";
import { baseImageUrl } from "../utils/Utils";
const GalleryMeme = () => {

  return (
    <>
      <PageTitle label="Memes Gallery" />

      <GalleryComponent url={`${baseImageUrl}process.php?meme=true`} title="" />
      
    </>
  );
};

export default GalleryMeme;
