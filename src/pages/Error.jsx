import React from "react";
import { Link } from "react-router-dom";

const Error = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#f4f6f8] px-5 sm:px-6 md:px-10 text-center">
      <h1 className="text-[72px] sm:text-[96px] md:text-[120px] font-bold text-[#dc3545]">
        404
      </h1>

      <h2 className="text-[24px] sm:text-[28px] md:text-[32px] font-semibold mt-2">
        Page Not Found
      </h2>

      <p className="text-[16px] sm:text-[18px] md:text-[20px] text-black/60 mt-4 mb-6">
        Sorry, the page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="no-underline px-6 py-3 sm:px-8 sm:py-4 bg-[#0d6efd] text-white rounded-md font-semibold"
      >
        Go Back Home
      </Link>
    </div>
  );
};

export default Error;
