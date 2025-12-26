import PageTitle from "../components/PageTitle";
import PageLoader from "../components/PageLoader";
import "../CustomLightbox.css";
import { useState } from "react";
const Calendar2024 = () => {

    const Calendar = [
        {
            month: "January",
            items: [
                {
                    day: "1st January",
                    activity: "New Year Celebration"
                },
                {
                    day: "5th January",
                    activity: "Monthly Prayer Section"
                },
                {
                    day: "6th January",
                    activity: "Executive Meeting: 7:00am UK time"
                },
                {
                    day: "25th-28th January",
                    activity: "Liberia International Conference 2024"
                },
                {
                    day: "27th January",
                    activity: "Monthly Prayer Section"
                },
                {
                    day: "Love Clinic",
                    activity: "Everyday by 7:00pm UK Time"
                },
            ]
        },
        {
            month: "February",
            items: [
                {
                    day: "2nd February",
                    activity: "Monthly Prayer Section"
                },
                {
                    day: "3rd February",
                    activity: "Executive Meeting: 7:00am UK time"
                },
                {
                    day: "23rd February",
                    activity: "Monthly Prayer Section"
                },
                {
                    day: "Love Clinic",
                    activity: "Everyday by 7:00pm UK Time"
                },

            ]
        },
        {
            month: "March",
            items: [
                {
                    day: "1st March",
                    activity: "Monthly Prayer Section"
                },
                {
                    day: "2nd March",
                    activity: "Executive Meeting: 7:00am UK time"
                },
                {
                    day: "22nd – 24th March",
                    activity: "Women International Conference 2024"
                },
                {
                    day: "29th March",
                    activity: "Good Friday Celebration"
                },
                {
                    day: "29th March",
                    activity: "Monthly Prayer Section"
                },
                {
                    day: "31st March",
                    activity: "Easter Sunday Celebration"
                },
                {
                    day: "Love Clinic",
                    activity: "Everyday by 7:00pm UK Time"
                },
            ]
        },
        {
            month: "April",
            items: [
                {
                    day: "1st April",
                    activity: "Easter Monday Celebration"
                },
                {
                    day: "5th April",
                    activity: "Monthly Prayer Section"
                },
                {
                    day: "6th April",
                    activity: "Executive Meeting: 7:00am UK time"
                },
                {
                    day: "26th April",
                    activity: "Monthly Prayer Section"
                },
                {
                    day: "Love Clinic",
                    activity: "Everyday by 7:00pm UK Time"
                },
            ]
        },
        {
            month: "May",
            items: [
                {
                    day: "3rd May",
                    activity: "Monthly Prayer Section"
                },
                {
                    day: "4th May",
                    activity: "Executive Meeting: 7:00am UK time"
                },
                {
                    day: "31st May",
                    activity: "Monthly Prayer Section"
                },
                {
                    day: "Love Clinic",
                    activity: "Everyday by 7:00pm UK Time"
                },
            ]
        },
        {
            month: "June",
            items: [
                {
                    day: "1st June",
                    activity: "Executive Meeting: 7:00am UK time"
                },
                {
                    day: "7th June",
                    activity: "Monthly Prayer Section"
                },
                {
                    day: "28th June",
                    activity: "Monthly Prayer Section"
                },
                {
                    day: "Love Clinic",
                    activity: "Everyday by 7:00pm UK Time"
                },
            ]
        },
        {
            month: "July",
            items: [
                {
                    day: "5th July",
                    activity: "Monthly Prayer Section"
                },
                {
                    day: "6th July",
                    activity: "Executive Meeting: 7:00am UK time"
                },
                {
                    day: "26th July",
                    activity: "Monthly Prayer Section"
                },
                {
                    day: "Love Clinic",
                    activity: "Everyday by 7:00pm UK Time"
                },
            ]
        },
        {
            month: "August",
            items: [
                {
                    day: "2nd August",
                    activity: "Monthly Prayer Section"
                },
                {
                    day: "3rd August",
                    activity: "Executive Meeting: 7:00am UK time"
                },
                {
                    day: "30th August",
                    activity: "Monthly Prayer Section"
                },
                {
                    day: "Love Clinic",
                    activity: "Everyday by 7:00pm UK Time"
                },
            ]
        },
        {
            month: "September",
            items: [
                {
                    day: "6th September",
                    activity: "Monthly Prayer Section"
                },
                {
                    day: "7th September",
                    activity: "Executive Meeting: 7:00am UK time"
                },
                {
                    day: "27th September",
                    activity: "Monthly Prayer Section"
                },
                {
                    day: "Love Clinic",
                    activity: "Everyday by 7:00pm UK Time"
                },
            ]
        },
        {
            month: "October",
            items: [
                {
                    day: "4th October",
                    activity: "Monthly Prayer Section"
                },
                {
                    day: "5th October",
                    activity: "Executive Meeting: 7:00am UK time"
                },
                {
                    day: "25th October",
                    activity: "Monthly Prayer Section"
                },
                {
                    day: "Love Clinic",
                    activity: "Everyday by 7:00pm UK Time"
                },
            ]
        },
        {
            month: "November",
            items: [
                {
                    day: "1st November",
                    activity: "Monthly Prayer Section"
                },
                {
                    day: "2nd November",
                    activity: "Executive Meeting: 7:00am UK time"
                },
                {
                    day: "23rd November",
                    activity: "Love University International 10th Year Anniversary"
                },
                {
                    day: "29th November",
                    activity: "Monthly Prayer Section"
                },
                {
                    day: "Love Clinic",
                    activity: "Everyday by 7:00pm UK Time"
                },
            ]
        },
        {
            month: "December",
            items: [
                {
                    day: "6th December",
                    activity: "Monthly Prayer Section"
                },
                {
                    day: "7th December",
                    activity: "Executive Meeting: 7:00am UK time"
                },
                {
                    day: "25th December",
                    activity: "Christmas Day"
                },
                {
                    day: "7th December",
                    activity: "Monthly Prayer Section"
                },
                {
                    day: "Love Clinic",
                    activity: "Everyday by 7:00pm UK Time"
                },
            ]
        },
    ]

  return (
    <>
      <PageTitle label="2024 Calendar" />

      <section className="min-h-[95vh] py-16 bg-secondary">
        <div className="container mx-auto px-9 md:px-18">
          <div className="flex flex-col md:flex-row flex-wrap items-start justify-between gap-3">
            {Calendar.map((cal, index) => (
              <div className="w-full md:w-[300px] lg:w-[338px] mb-9" key={index}>
                <div className="">
                  <div className="w-full text-gray-400 text-xl mb-7 border-b border-gray-900">
                    {cal.month}
                  </div>
                  <div className="text-gray-600 text-[14px] tracking-tight">
                    {
                        cal.items.map((item, index) => <p className="py-1" key={index}>
                            <span className="font-semibold">{item.day}:</span>
                            <span className="px-2">{item.activity}</span>
                        </p>)
                    }
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-gray-500 text-[14px]">
            <p className="font-bold">Sister Tetsoma Neyin</p>
            <p className="italic">International Secretary General</p>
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

export default Calendar2024;
