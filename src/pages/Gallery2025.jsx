import PageTitle from "../components/PageTitle";
import PageLoader from "../components/PageLoader";
import { baseImageUrl } from "../utils/Utils";
import GalleryComponent from "../components/GalleryComponent";
const Gallery2025 = () => {
  // Use import.meta.glob to dynamically import all images with specified extensions
  // The eager: true option ensures all images are loaded at build time, not lazily
  // const bishop2025 = import.meta.glob(
  //   "../assets/2025/henry/*.{png,jpg,jpeg,svg}",
  //   { eager: true, query: "?url", import: "default" }
  // );
  // const jevan2025 = import.meta.glob(
  //   "../assets/2025/jevan/*.{png,jpg,jpeg,svg}",
  //   { eager: true, query: "?url", import: "default" }
  // );

  // // Convert the imported object into an array of image URLs
  // const bishopUrls = Object.values(bishop2025);
  // const jevanUrls = Object.values(jevan2025);
 

  return (
    <>
      <PageTitle label="2025 Round up" />
      <GalleryComponent url={`${baseImageUrl}process.php?christmas2025=true`} title="Merry Christmas and Happy New Year from LUI INTERNATIONAL PRESIDENT" />

      <GalleryComponent url={`${baseImageUrl}process.php?bishopbday2025=true`} title="LUI INTERNATIONAL PRESIDENT (BISHOP DR. Henry A. Gabriel - Prince) BIRTHDAY PARTY ON THE 23RD OF NOVEMBER 2025." />

      <GalleryComponent url={`${baseImageUrl}process.php?jevanbday2025=true`} title="LUI INTERNATIONAL YOUTH BIRTHDAY PARTY (JEVAN GABRIEL PRINCE) on the 16th of December 2025." />

    </>
  );
};

export default Gallery2025;
