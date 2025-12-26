import PageTitle from "../components/PageTitle";
import PageLoader from "../components/PageLoader";
import "../CustomLightbox.css";
import { useState } from "react";
const Calendar2023 = () => {
  const Calendar = [
    {
      month: "January",
      items: [
        {
          day: "1st January",
          activity: "New Year Celebration",
        },
        {
          day: "First week in January",
          activity:
            "All countries and states should observe their local conferences (All National Presidents should take note and reports be submitted to the International Secretary)",
        },
        {
          day: "7th January",
          activity: "Executive Meeting: 8:00am UK time",
        },
        {
          day: "27th January",
          activity: "Prayer section",
        },
        {
          day: "Love Clinic",
          activity: "Every Wednesday by 7:00pm UK Time",
        },
      ],
    },
    {
      month: "February",
      items: [
        {
          day: "4th February",
          activity: "Executive Meeting: 8:00am UK time",
        },
        {
          day: "First week in February",
          activity:
            "All countries and states should observe their local conferences (All National Presidents should take note and reports be submitted to the International Secretary)",
        },
        {
          day: "14th February",
          activity: "LUI Lovers Day",
        },
        {
          day: "23rd -26th February",
          activity: "LUI South Africa International Conference",
        },
        {
          day: "24th February",
          activity: "Prayer section",
        },
        {
          day: "Love Clinic",
          activity: "Every Wednesday by 7:00pm UK Time",
        },
      ],
    },
    {
      month: "March",
      items: [
        {
          day: "4th March",
          activity: "Executive Meeting: 7:00am UK time",
        },
        {
          day: "First week in March",
          activity:
            "All countries and states should observe their local conferences (All National Presidents should take note and reports be submitted to the International Secretary)",
        },
        {
          day: "8th March",
          activity: "LUI Women's Day",
        },
        {
          day: "19th March",
          activity: "LUI Mothers's Day",
        },
        {
          day: "31st March",
          activity: "Prayer Section",
        },
        {
          day: "Love Clinic",
          activity: "Every Wednesday by 7:00pm UK Time",
        },
      ],
    },
    {
      month: "April",
      items: [
        {
          day: "1st April",
          activity: "Executive Meeting: 8:00am UK time",
        },
        {
          day: "First week in March",
          activity:
            "All countries and states should observe their local conferences (All National Presidents should take note and reports be submitted to the International Secretary)",
        },
        {
          day: "7th April",
          activity: "Good Friday",
        },
        {
          day: "9th April",
          activity: "Easter Sunday",
        },
        {
          day: "28th April",
          activity: "Prayer Section",
        },
        {
          day: "Love Clinic",
          activity: "Every Wednesday by 7:00pm UK Time",
        },
      ],
    },
    {
      month: "May",
      items: [
        {
          day: "6th May",
          activity: "Executive Meeting: 7:00am UK time",
        },
        {
          day: "First week in May",
          activity:
            "All countries and states should observe their local conferences (All National Presidents should take note and reports be submitted to the International Secretary)",
        },
        {
          day: "11th - 13th May",
          activity: "LUI Akwa Ibom Nigeria International",
        },
        {
          day: "26th May",
          activity: "Prayer Section",
        },
        {
          day: "Love Clinic",
          activity: "Every Wednesday by 7:00pm UK Time",
        },
      ],
    },
    {
      month: "June",
      items: [
        {
          day: "3rd June",
          activity: "Executive Meeting: 7:00am UK time",
        },
        {
          day: "First week in June",
          activity:
            "All countries and states should observe their local conferences (All National Presidents should take note and reports be submitted to the International Secretary)",
        },
        {
          day: "18th June",
          activity: "Fathers Day",
        },
        {
          day: "30th June",
          activity: "Prayer Section",
        },
        {
          day: "Love Clinic",
          activity: "Every Wednesday by 7:00pm UK Time",
        },
      ],
    },
    {
      month: "July",
      items: [
        {
          day: "1st July",
          activity: "Executive Meeting: 7:00am UK time",
        },
        {
          day: "First week in July",
          activity:
            "All countries and states should observe their local conferences (All National Presidents should take note and reports be submitted to the International Secretary)",
        },
        {
          day: "28th July",
          activity: "Prayer Section",
        },
        {
          day: "Love Clinic",
          activity: "Every Wednesday by 7:00pm UK Time",
        },
      ],
    },
    {
      month: "August",
      items: [
        {
          day: "5th August",
          activity: "Executive Meeting: 7:00am UK time",
        },
        {
          day: "First week in August",
          activity:
            "All countries and states should observe their local conferences (All National Presidents should take note and reports be submitted to the International Secretary)",
        },
        {
          day: "24-27th August",
          activity: "LUI UK / Ireland International Conference holding",
        },
        {
          day: "30th August",
          activity: " Prayer Section",
        },
        {
          day: "Love Clinic",
          activity: "Every Wednesday by 7:00pm UK Time",
        },
      ],
    },
    {
      month: "September",
      items: [
        {
          day: "2nd September",
          activity: "Executive Meeting: 7:00am UK time",
        },
        {
          day: "First week in September",
          activity:
            "All countries and states should observe their local conferences (All National Presidents should take note and reports be submitted to the International Secretary)",
        },
        {
          day: "29th September",
          activity: "Prayer Section",
        },
        {
          day: "Love Clinic",
          activity: "Every Wednesday by 7:00pm UK Time",
        },
      ],
    },
    {
      month: "October",
      items: [
        {
          day: "7th October",
          activity: "Executive Meeting: 7:00am UK time",
        },
        {
          day: "First week in October",
          activity:
            "All countries and states should observe their local conferences (All National Presidents should take note and reports be submitted to the International Secretary)",
        },
        {
          day: "26-29th October",
          activity: "LUI Kenya International Conference",
        },
        {
          day: "27th October",
          activity: "Prayer Section",
        },
        {
          day: "Love Clinic",
          activity: "Every Wednesday by 7:00pm UK Time",
        },
      ],
    },
    {
      month: "November",
      items: [
        {
          day: "4th November",
          activity: "Executive Meeting: 7:00am UK time",
        },
        {
          day: "First week in November",
          activity:
            "All countries and states should observe their local conferences (All National Presidents should take note and reports be submitted to the International Secretary)",
        },
        {
          day: "23rd November",
          activity: "LUI Anniversary",
        },
        {
          day: "25th November",
          activity: "Prayer Section",
        },
        {
          day: "Love Clinic",
          activity: "Every Wednesday by 7:00pm UK Time",
        },
      ],
    },
    {
      month: "December",
      items: [
        {
          day: "2nd December",
          activity: "Executive Meeting: 7:00am UK time",
        },
        {
          day: "First week in December",
          activity:
            "All countries and states should observe their local conferences (All National Presidents should take note and reports be submitted to the International Secretary)",
        },
        {
          day: "7th - 10th December",
          activity: "LUI Pakistan International Conference",
        },
        {
          day: "25th December",
          activity: "Christmas Day",
        },
        {
          day: "29th December",
          activity: "Prayer Section",
        },
        {
          day: "Love Clinic",
          activity: "Every Wednesday by 7:00pm UK Time",
        },
      ],
    },
  ];

  return (
    <>
      <PageTitle label="2023 Calendar" />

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
            <p className="font-bold">Bemigho Izuagie</p>
            <p className="italic">Ag, International Secretary General</p>
            <p>
              <span className="font-bold">APPROVED BY:</span> FOUNDING MEMBERS
            </p>
          </div>
        </div>
      </section>

      <PageLoader />
    </>
  );
};

export default Calendar2023;
