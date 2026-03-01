import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import pen from "../assets/pen.png";
import can from "../assets/can.png";
import { toast } from "react-toastify";
import SkeletonCard from "../components/SkeletonCard";

const OngoingPage = () => {
  const [goals, setGoals] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchGoals = async () => {
    try {
      setLoading(true); // Start loading
      const res = await fetch(
        "https://backend-project-czrv.onrender.com/api/goals/ongoing",
      );
      const data = await res.json();
      setGoals(data);
      setLoading(false); // End loading
    } catch (err) {
      setError("Failed to fetch goals");
      setLoading(false); // End loading even on error
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const handleDelete = async (id) => {
    try {
      await fetch(
        `https://backend-project-czrv.onrender.com/api/goals/${id}/delete`,
        {
          method: "DELETE",
        },
      );
      fetchGoals();
      toast.success("GOAL DELETED SUCCESSFULLY");
    } catch (error) {
      console.error("FAILED TO DELETE", error);
      toast.error("FAILED TO DELETE");
    }
  };

  return (
    <div className="mx-[20px] sm:mx-[40px] md:mx-[80px] lg:mx-[100px] my-[32px]">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h2 className="font-montserrat font-bold text-[28px] sm:text-[32px] md:text-[36px] text-black m-0">
          Ongoing
        </h2>
        <Link
          to="/newgoal"
          className="no-underline font-montserrat font-semibold text-[16px] sm:text-[18px] md:text-[20px] text-[#0585cd] cursor-pointer"
        >
          + Create New Goals
        </Link>
      </div>

      {/* LOADING STATE */}
      {loading && (
        <div className="mt-8 flex flex-col gap-6 sm:gap-[40px] lg:gap-[60px]">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      )}

      {/* ERROR STATE */}
      {error && (
        <p className="mt-8 font-montserrat font-normal text-[16px] sm:text-[18px] md:text-[20px] text-red-500">
          {error}
        </p>
      )}

      {!loading && goals.length === 0 && (
        <p className="mt-10 text-center text-black/70 text-[16px] sm:text-[18px]">
          No goals yet.
        </p>
      )}

      {!loading && goals.length > 0 && (
        <div className="mt-[40px] flex flex-col gap-[40px] sm:gap-[60px]">
          {goals.map((goal) => (
            <div
              key={goal._id}
              className="text-start px-[20px] sm:px-[35px] pt-[24px] pb-[40px] sm:pb-[50px] shadow-[0_4px_4px_rgba(0,0,0,0.2)] flex flex-col gap-[25px] sm:gap-[35px]"
            >
              <div className="flex flex-col gap-[12px]">
                <h3 className="font-montserrat font-semibold text-[22px] sm:text-[26px] md:text-[28px] text-black m-0">
                  {goal.title}
                </h3>
                <h4 className="font-montserrat font-semibold text-[16px] sm:text-[18px] md:text-[20px] text-[#0585cd] m-0">
                  In Progress
                </h4>
                <p className="font-montserrat font-normal text-[16px] sm:text-[18px] md:text-[20px] leading-[24.38px] text-black/80 m-0">
                  {goal.description}
                </p>
              </div>

              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                <div className="w-full sm:w-[368px] flex flex-col items-start gap-[12px]">
                  <div className="flex justify-between w-full items-start">
                    <p className="font-montserrat font-normal text-[14px] sm:text-[16px] text-black/80 m-0">
                      Progress
                    </p>
                    <p className="font-montserrat font-normal text-[14px] sm:text-[16px] text-black/80 m-0">
                      {goal.progress}%
                    </p>
                  </div>
                  <div className="w-full bg-[#d9d9d9] h-[12px] rounded-[10px]">
                    <div
                      className="h-[12px] rounded-[10px]"
                      style={{
                        width: `${goal.progress}%`,
                        backgroundColor:
                          goal.progress <= 30
                            ? "#FF0000CC"
                            : goal.progress <= 60
                              ? "#FFA500"
                              : goal.progress <= 90
                                ? "#90EE90"
                                : "#339933",
                      }}
                    ></div>
                  </div>
                </div>

                <div className="w-full lg:w-fit flex flex-col sm:flex-row gap-[16px] sm:gap-[40px] lg:gap-[100px] cursor-pointer">
                  <Link
                    to={`/progress/${goal._id}`}
                    className="no-underline flex items-center justify-center gap-[10px] rounded-[10px] p-[16px] bg-[#0585cd] cursor-pointer"
                  >
                    <img src={pen} alt="Update icon" />
                    <p className="font-montserrat font-semibold text-[16px] sm:text-[18px] md:text-[20px] text-white m-0">
                      Update Progress
                    </p>
                  </Link>
                  <button
                    onClick={() => handleDelete(goal._id)}
                    className="no-underline flex items-center justify-center gap-[10px] rounded-[10px] p-[16px] bg-white border border-[#0585cd] cursor-pointer"
                  >
                    <img src={can} alt="Delete icon" />
                    <p className="font-montserrat font-semibold text-[16px] sm:text-[18px] md:text-[20px] text-[#0585cd] m-0">
                      Delete
                    </p>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OngoingPage;
