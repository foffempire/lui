import React from "react";
import PageTitle from "../components/PageTitle";
import PageLoader from "../components/PageLoader";
import Button from "../components/Button";
import { BsEye } from "react-icons/bs";
import { MdSafetyCheck } from "react-icons/md";
import { BiUserCheck } from "react-icons/bi";

const About = () => {
  return (
    <>
      <PageTitle label="About us" />
      <section id="about" className="min-h-[95vh] py-16 bg-secondary">
        <div className="container mx-auto px-4 md:px-18 lg:px-24">
          <div className="text-gray-500">
            <div className="font-semibold">BACKGROUND /PREAMBLE</div>
            <p className="py-2">
              Love University International is a Christian organization formed
              on 23rd November 2015 in the GREAT UNITED KINGDOM.
            </p>
            <p className="py-2">LUI – Means LOVE UNIVERSITY INTERNATIONAL.</p>
            <p className="py-2">LUE – Means LOVE UNIVERSITY EUROPE</p>
            <p className="py-2">
              LUEI – means LOVE UNIVERSITY EUROPE INTERNATIONAL
            </p>
            <p className="py-2">(Both Organizations are the same)</p>
            <p className="py-2">
              Love University international came to existence when the founding
              members that were Five Doctors have various marital issues and as
              such, they have no one to salvage their marital issues but rather
              turn to God and eventually their marriages were sustained.
            </p>
            <p className="py-2">
              It was established by Five Doctors namely: <br />
              1. Bishop DR. Henry A. Gabriel Prince Sr. – (Visionary, Founding
              Member/International President) <br />
              2. Dr. Duarte Oliveria – (Founding Member/International Vice –
              President) <br />
              3. Dr. Philip David – (Founding Member/Elder) <br />
              4. Dr. Sarah Baldwin – (Founding Member) <br />
              5. (LATE) Dr. Dave Dave – (Founding Member)
            </p>
            <p className="py-2">
              In this regard, they decided to form Love University International
              as a symbol of God’s love towards them and their families.
            </p>
            <p className="py-2">
              Some churches were invited nationwide to disclose this vision or
              dream about the organization.
            </p>
            <p className="py-3 my-3 ml-6 px-6 border-l-2 border-blue-500 italic">
              Bishop DR. Henry A. Gabriel Prince Sr. is the MAIN Visionary of
              LUI. He is also its International President. During the service,
              church members from different denomination welcomed the idea and
              hence the organization gained it recognition. Love University
              International is a subsidiary organization with all Love
              International WORLDWIDE.
            </p>
            <p className="py-2">
              LUI is all over the world. It hosts conferences, seminars,
              crusades, revives, connect church leaders with other churches etc.
              all over the world.
            </p>
            <p className="py-2">
              LUI had its First ever Conference in Soul Clinic Community
              Paynesville Monrovia Liberia West Africa on DECEMBER 10th, 2015.
            </p>

            <div className="font-semibold mt-12 mb-3">AIM AND OBJECTIVES</div>
            <p className="py-2">
              AIM <br />
              1. The main aim of the organization is to express the love of God
              to one and another.
            </p>
            <p className="py-2">
              OBJECTIVES
              <br />
              1. To embrace each other with love for the dissemination of the
              word of God all over the world.
              <br />
              2. To seek the welfare of families under the membership of the
              association.
              <br />
              3. To help develop church leaders, connect and revives churches
              and programs.
              <br />
              4. To empower weak members spiritually as well as economically to
              cope with difficulties in life endeavor.
              <br />
              5. To liaise and affiliate with other Christian organizations or
              group to promote God’s love for humanity.
            </p>

            <div className="font-semibold mt-12 mb-3">
              NAME AND PURPOSE OF THE ORGANIZATION
            </div>
            <p className="py-2">
              1. The official name of the organization is Love University
              International (LUI).
            </p>
            <p className="py-2">
              2. The organization will use the full name above or its acronym
              LUI in all publicity materials and correspondence.
            </p>
            <p className="py-2">
              PURPOSE: <br />
              💛The purpose of LUI is to express the love of God to one another
              (i.e. God’s LOVE).
            </p>
            <p className="py-2">
              ❤Being part of LUI is a family affair and you will be able to
              travel at all times with the support of LUI in your Country and in
              conjunction with the parent organization Love University
              International.
            </p>
            <p className="py-2">
              💙LUI helps you and support you with your visa application when
              travelling internationally but are not responsible for your
              transportation fare. All members must travel once a year.
            </p>
            <p className="py-2">
              ❤LUI in partnership with LUI Head Quarters Host Conferences,
              Seminars and Revives etc. all over the world.
            </p>
            <p className="py-2">
              💕Love University International is not a church and do not have a
              church for its organization. <br />
              It is not a church planter but connects Pastors or Church leaders
              with other churches or organizations to support them.
            </p>

            <div className="font-semibold mt-12 mb-3">LUI MEMBERSHIP</div>
            <p className="py-2">
              REQUIREMENTS <br />
              1. All currently LUI members are eligible to be voting members.{" "}
              <br />
              2. All members who are not currently enrolled LUI is eligible to
              be non -voting members. <br />
              3. All members are required to demonstrate honesty and
              trustworthiness for the purpose of this organization. <br />
              4. Membership decisions will not discriminate on the basis of
              race, color, tribe, national origin, sex, pregnancy, disability,
              age, medical relation (e.g. cancer related), and marital status.{" "}
              <br />
              5. All Executive / Non- Executive Members are required to pay an
              annual fee prior to taking part in any organizational activity.{" "}
              <br />
              6. Membership is open to all interested. <br />
              7. A member who has fulfilled the organization’s criteria shall be
              given a T-shirt and an identity card. This is sold to the Member.{" "}
              <br />
              9. Any member who work contrary towards the development of the
              association shall be penalized as determined by the Founding
              Members.
            </p>

            <div className="font-semibold mt-12 mb-3">LUI MEMBER RIGHTS</div>
            <p className="py-2">
              🖤All Members are eligible to attend all meetings and activities
              of the organization. <br />
              ❣Current members who have fulfilled their annual enrollment
              contributions are required to establish a fee scale for members
              failing to attend meetings without informing the International
              President and International Secretary General three days before
              the meeting.
            </p>

            <div className="font-semibold mt-12 mb-3">
              LUI WITHDRAWAL OF MEMBERSHIP
            </div>
            <p className="py-2">
              1. Members may have their membership withdrawn for failure to
              adhere to the requirements for membership as stated above. <br />
              2. A simple majority vote of the quorum of membership at a regular
              meeting or special meeting shall be sufficient to withdraw
              membership. <br />
              3. Members to be voted upon in this regard will be notified of the
              intention to do so in writing at least one week prior to meeting
              at which the vote will be taken
            </p>

            <div className="font-semibold mt-12 mb-3">
              LUI ORGANS OF THE ASSOCIATION
            </div>
            <p className="py-2">
              The Association comprises of the following Organs; <br />
              1. The Founding Members/ International Executives <br />
              2. The Advisory Board <br />
              3. National Presidents <br />
              4. National Executives <br />
              5. The Committees <br />
              6. The General Membership
            </p>
          </div>
        </div>
      </section>
      <PageLoader />
    </>
  );
};

export default About;
