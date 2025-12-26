import PageTitle from "../components/PageTitle";
import PageLoader from "../components/PageLoader";

const Services = () => {
  return (
    <>
      <PageTitle label="LUI Services" />
      <section id="about" className="min-h-[95vh] py-16 bg-secondary">
        <div className="container mx-auto px-4 md:px-18 lg:px-24">
          <div className="text-gray-500">
            <div className="font-semibold">
              LUI IS ENGAGED IN THE VARIOUS ACTIVITIES & IF YOU WANT US TO CARRY
              ON THE FOLLOWING EVENTS, PLEASE CONTACT US:
            </div>

            <div className="py-4">
              <p className="py-2 font-medium">ORDINATION PROGRAM: </p>
              Are you interested to be ordained. Give us a call and we will do
              the rest for you:
            </div>
            <div className="py-4">
              The following is the cost for ORDINATION. <br />
              1》 Leadership Training = $50.00 <br />
              2》 International License to operate home and abroad = $75.00{" "}
              <br />
              3》 Certificate of Leadership = $50.00 <br />
              4》 Ordination: <br />
              A. Bishop = $50.00 <br />
              B. Apostle and Pastor = $30.00 <br />
              C. Deacons and other Church Leadership = $25.00 <br />
            </div>

            <div className="py-4">
              <p className="py-2 font-medium">MARRIAGE: </p>
              Get married and be blessed by God. <br />
              We organise and coordinate your wedding and we give you some
              counselling to help you and your partner in life. <br />
              (Note: we only marry up a man and a woman, according to the Bible)
              a. Coordinating the Marriage Ceremony = $100.00 <br />
              b. LUI Marriage Certificate = $100.00 <br />
              c. Counselling (Daily word of God to build you up)= $100.00 <br />
            </div>
            <div className="py-4">
              <p className="py-2 font-medium">MARRIAGE COUNSELLING: </p>
              Get counsel into your marriage. <br />
              3 Course <br />
              $100.00 per Course. <br />
            </div>
            <div className="py-4">
              {" "}
              <p className="py-2 font-medium">CHILD DEDICATION: </p>
              Dedicate your child to God not Man. <br />
              It only cost = $250.00 <br />
            </div>
            <p className="py-4">We do the rest</p>
          </div>
        </div>
      </section>
      <PageLoader />
    </>
  );
};

export default Services;
