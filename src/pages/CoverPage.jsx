import React from "react";
import { Link } from "react-router-dom";
import girl from "../assets/bro.png";

const CoverPage = () => {
  return (
    <div
      className="grid grid-cols-[1fr_2fr] gap-[146px] mx-[100px] my-[58px]
                 sm:grid-cols-1 sm:gap-10 sm:mx-5
                 md:grid-cols-[1fr_2fr] md:gap-16 md:mx-[40px]
                 lg:mx-[100px]"
    >
      <img
        src={girl}
        alt="Illustration"
        className="sm:w-full sm:max-w-[400px] sm:mx-auto"
      />

      <div
        className="text-start flex flex-col gap-[25px] items-start
                   sm:text-center sm:items-center"
      >
        <h1
          className="font-montserrat font-semibold text-[36px] leading-[43.88px] text-black m-0
                     sm:text-[28px] sm:leading-[34px]"
        >
          Improve Productivity By Managing{" "}
          <span className="text-[#0585cd]">Your Goals</span>
        </h1>

        <p
          className="font-montserrat font-normal text-[20px] leading-[24.38px]
                     tracking-[2%] text-black/80 m-0
                     sm:text-[16px] sm:leading-[22px]"
        >
          Managing your goals helps you stay focused, organized, and motivated
          every day. With a clear plan and steady progress, you can track what
          matters most and make better use of your time. Set meaningful goals,
          monitor your growth, and build healthy habits that move you closer to
          success. Small, consistent steps lead to big achievements when you
          stay committed and intentional.
        </p>

        <Link
          to="/allgoals"
          className="no-underline p-[16px] rounded-[10px] bg-[#0585cd]
                     font-montserrat font-semibold text-[20px] text-white cursor-pointer
                     sm:text-[18px]"
        >
          Manage Goals
        </Link>
      </div>
    </div>
  );
};

export default CoverPage;
