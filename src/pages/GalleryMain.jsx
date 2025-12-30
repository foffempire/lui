import PageTitle from "../components/PageTitle";
import PageLoader from "../components/PageLoader";
import GalleryComponent from "../components/GalleryComponent";
import { baseImageUrl } from "../utils/Utils";
const GalleryMain = () => {

  return (
    <>
      <PageTitle label="Main Gallery" />

      <GalleryComponent url={`${baseImageUrl}process.php?ambassador=true`} title="AMBASSADOR AWARD PRESENTED TO BISHOP DR. HENRY A. GABRIEL PRINCE (10th of June, 2021)" subtitle="Thanks to the College of Bishops, Apostle Clergy, Ministers USA for Awarding Bishop Dr. Henry A. Gabriel Prince an Ambassador Award. The Award was received by our Honorable LUI International Secretary General(Pastor Hope Samuel Udofia) on behalf of our LUI International President(Bishop Dr. Henry A. Gabriel Prince) as an “AMBASSADOR” in recognition of love and commitment to the kingdom investment and advancement towards United Nations Council College of Bishops, Apostles & Clergy USA. Glory be God Almighty!!" />

      <GalleryComponent url={`${baseImageUrl}process.php?henryordination=true`} title="All Ordination Photos of Bishop Dr. Henry A. Gabriel Prince Sr." />

      <GalleryComponent url={`${baseImageUrl}process.php?more=true`} title="More" />


    </>
  );
};

export default GalleryMain;
