import PageTitle from "../components/PageTitle";
import PageLoader from "../components/PageLoader";
import "../CustomLightbox.css";
import { useState } from "react";
const Calendar2022 = () => {
  const Calendar = [
    {
      month: "January",
      items: [
        {
          day: "8th January",
          activity: "Executive Meeting: 8:00am UK time",
        },
        {
          day: "January",
          activity: " LUI General Activities",
        },
      ],
    },
    {
      month: "February",
      items: [
        {
          day: "5th February",
          activity: "Executive Meeting: 8:00am UK time",
        },
        
        {
          day: "14th February",
          activity: "LUI Lovers Day",
        },
      ],
    },
    {
      month: "March",
      items: [
        {
          day: "5th March",
          activity: "Executive Meeting: 8:00am UK time",
        },
        
        {
          day: "March 21st - April 3rd",
          activity: "LUI GHANA INTERNATIONAL CONFERENCE IN ACCRA, GHANA",
        },        
      ],
    },
    {
      month: "April",
      items: [
        {
          day: "2nd April",
          activity: "Executive Meeting: 8:00am UK time",
        },
        {
          day: "4th - 14th  April",
          activity: "LUI EGYPT CONFERENCE",
        },        
      ],
    },
    {
      month: "May",
      items: [
        {
          day: "7th May",
          activity: "Executive Meeting: 8:00am UK time",
        },
        {
          day: "25th - 29th May",
          activity: "LUI BURUNDI INTERNATIONAL CONFERENCE",
        },
      ],
    },
    {
      month: "June",
      items: [
        {
          day: "4th June",
          activity: "Executive Meeting: 8:00am UK time",
        },
        {
          day: "22nd - 26th June",
          activity: "LUI UGANDA INTERNATIONAL CONFERENCE IN KAMPALA, UGANDA",
        },
      ],
    },
    {
      month: "July",
      items: [
        {
          day: "2nd July",
          activity: "Executive Meeting: 8:00am UK time",
        },
      ],
    },
    {
      month: "August",
      items: [
        {
          day: "6th August",
          activity: "Executive Meeting: 8:00am UK time",
        },
        {
          day: "24-28th August",
          activity: "LUI CANADA INTERNATIONAL CONFERENCE IN ONTERIO, CANADA (Conference Fee: 10Canadian Dollars)",
        },
      ],
    },
    {
      month: "September",
      items: [
        {
          day: "3rd September",
          activity: "Executive Meeting: 8:00am UK time",
        },
        {
          day: "19th - 25th September",
          activity: "LUI PAKISTAN INTERNATIONAL CONFERENCE",
        },
      ],
    },
    {
      month: "October",
      items: [
        {
          day: "8th October",
          activity: "Executive Meeting: 8:00am UK time",
        },
        {
          day: "28th - 30th October",
          activity: "LUI SOUTH AFRICA INTERNATIONAL CONFERENCE",
        },
      ],
    },
    {
      month: "November",
      items: [
        {
          day: "5th November",
          activity: "Executive Meeting: 8:00am UK time",
        },
        {
          day: "LUI SWEDEN INTERNATIONAL CONFERENCE November",
          activity: "LUI SWEDEN INTERNATIONAL CONFERENCE",
        },
      ],
    },
    {
      month: "December",
      items: [
        {
          day: "3rd December",
          activity: "Executive Meeting: 8:00am UK time",
        },
        {
          day: "25th December",
          activity: "Christmas Day",
        },
      ],
    },
  ];

  return (
    <>
      <PageTitle label="2022 Calendar" />

      <section className="min-h-[95vh] py-16 bg-secondary">
        <div className="container mx-auto px-9 md:px-18">
          <div className="flex flex-col md:flex-row flex-wrap items-start justify-between gap-3">
            {Calendar.map((cal, index) => (
              <div
                className="w-full md:w-[300px] lg:w-[338px] mb-9"
                key={index}
              >
                <div className="">
                  <div className="w-full text-gray-400 text-xl mb-7 border-b border-gray-900">
                    {cal.month}
                  </div>
                  <div className="text-gray-600 text-[14px] tracking-tight">
                    {cal.items.map((item, index) => (
                      <p className="py-1" key={index}>
                        <span className="font-semibold">{item.day}:</span>
                        <span className="px-2">{item.activity}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-gray-500 text-[14px]">
            <div className="italic">Note: Each Countries can also have their Local Conference and Select their dates for the International Executive’s approval.</div>
            <div className="italic pt-3">Thank you.</div>
          </div>

          <div className="text-gray-500 my-5 text-[14px]">            
            <p className="font-bold">Evangelist Bemigho Izuagie</p>
            <p className="flex">Acting International Secretary General <img draggable="false" role="img" className="w-3" alt="🇳🇬" src="https://s.w.org/images/core/emoji/17.0.2/svg/1f1f3-1f1ec.svg" /></p>
          </div>

          <div className="text-gray-500 my-5 text-[14px]">            
            <p className="font-bold">Apostle Idorenyin Samuel UDOFIA</p>
            <p className="flex">Acting International Vice President <img draggable="false" role="img" className="w-3" alt="🇳🇬" src="https://s.w.org/images/core/emoji/17.0.2/svg/1f1f3-1f1ec.svg" /></p>
          </div>

          <div className="text-gray-500 my-5 text-[14px]">            
            <p className="font-bold">Ambassador Bishop Dr. Henry A Gabriel – Prince Sr</p>
            <p className="flex">International President/ Visionary & General Oversee <img draggable="false" role="img" className="w-3" alt="🇬🇧" src="https://s.w.org/images/core/emoji/17.0.2/svg/1f1ec-1f1e7.svg" /></p>
          </div>
        </div>
      </section>

      <PageLoader />
    </>
  );
};

export default Calendar2022;
