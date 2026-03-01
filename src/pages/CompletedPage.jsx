import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import pen from "../assets/pen.png";
import can from "../assets/can.png";
import { toast } from "react-toastify";
import SkeletonCard from "../components/SkeletonCard";

const CompletedPage = () => {
  const [goals, setGoals] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchGoals = async () => {
    try {
      setLoading(true);
      const res = await fetch(
        "https://backend-project-czrv.onrender.com/api/goals/completed",
      );
      const data = await res.json();
      setGoals(data);
      setLoading(false);
    } catch (err) {
      setError("Failed to fetch goals");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const handleDelete = async (id) => {
    try {
      await fetch(
        `https://backend-project-czrv.onrender.com/api/goals/${id}/delete`,
        { method: "DELETE" },
      );
      fetchGoals();
      toast.success("GOAL DELETED SUCCESSFULLY");
    } catch {
      toast.error("FAILED TO DELETE");
    }
  };

  return (
    <div className="mx-4 sm:mx-8 lg:mx-[100px] my-[32px]">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h2 className="font-montserrat font-bold text-[36px] text-black m-0">
          Completed
        </h2>
        <Link
          to="/newgoal"
          className="no-underline font-montserrat font-semibold text-[20px] text-[#0585cd]"
        >
          + Create New Goals
        </Link>
      </div>

      {/* LOADING */}
      {loading && (
        <div className="mt-8 flex flex-col gap-6 sm:gap-[40px] lg:gap-[60px]">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      )}

      {/* ERROR */}
      {error && (
        <p className="mt-8 font-montserrat text-[20px] text-red-500">
          {error}
        </p>
      )}

      {/* EMPTY */}
      {!loading && goals.length === 0 && (
        <p className="mt-10 text-center text-black/70 text-[18px]">
          No Completed goals yet.
        </p>
      )}

      {/* COMPLETED GOALS */}
      {!loading && goals.length > 0 && (
        <div className="mt-[40px] flex flex-col gap-[60px]">
          {goals.map((goal) => (
            <div
              key={goal._id}
              className="text-start px-[35px] pt-[24px] pb-[50px] shadow-[0_4px_4px_rgba(0,0,0,0.2)] flex flex-col gap-[35px]"
            >
              {/* TEXT SECTION */}
              <div className="flex flex-col gap-[12px] items-start">
                <p className="font-montserrat font-semibold text-[20px] text-[#0585cd] m-0">
                  Congratulations 🎉
                </p>

                <h3 className="font-montserrat font-semibold text-[28px] text-black m-0">
                  {goal.title}
                </h3>

                <p className="font-montserrat font-normal text-[20px] leading-[24.38px] text-black/80 m-0">
                  {goal.description}
                </p>
              </div>

              {/* PROGRESS + ACTIONS */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                {/* PROGRESS BAR */}
                <div className="w-full sm:w-[368px] flex flex-col gap-[12px]">
                  <div className="flex justify-between">
                    <p className="text-[16px] text-black/80 m-0">
                      Progress
                    </p>
                    <p className="text-[16px] text-black/80 m-0">
                      100%
                    </p>
                  </div>

                  <div className="w-full bg-[#d9d9d9] h-[12px] rounded-[10px]">
                    <div className="h-[12px] w-full rounded-[10px] bg-[#339933]" />
                  </div>
                </div>

                {/* BUTTONS */}
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-[40px]">
                  <Link
                    to={`/progress/${goal._id}`}
                    className="no-underline flex items-center justify-center gap-[10px] rounded-[10px] p-[16px] bg-[#0585cd]"
                  >
                    <img src={pen} alt="Edit icon" />
                    <p className="font-montserrat font-semibold text-[20px] text-white m-0">
                      Edit
                    </p>
                  </Link>

                  <button
                    onClick={() => handleDelete(goal._id)}
                    className="flex items-center justify-center gap-[10px] rounded-[10px] p-[16px] bg-white border border-[#0585cd]"
                  >
                    <img src={can} alt="Delete icon" />
                    <p className="font-montserrat font-semibold text-[20px] text-[#0585cd] m-0">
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

export default CompletedPage;
