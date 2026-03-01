import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import pen from "../assets/pen.png";
import can from "../assets/can.png";
import { toast } from "react-toastify";
import SkeletonCard from "../components/SkeletonCard";

const AllGoals = () => {
  const [goals, setGoals] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchGoals = async () => {
    try {
      setLoading(true);
      const res = await fetch(
        "https://backend-project-czrv.onrender.com/api/goals/allgoals",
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
      <div className="flex items-center justify-between">
        <h2 className="font-montserrat font-bold text-[36px] text-black m-0">
          All Goals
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
      {error && <p className="mt-8 text-[20px] text-red-500">{error}</p>}

      {!loading && goals.length > 0 && (
        <div className="mt-[40px] flex flex-col gap-[60px]">
          {goals.map((goal) => (
            <div
              key={goal._id}
              className="px-[35px] pt-[24px] pb-[50px] shadow-[0_4px_4px_rgba(0,0,0,0.2)] flex flex-col gap-[35px]"
            >
              <div className="flex flex-col gap-[12px]">
                <h3 className="text-[28px] font-semibold">{goal.title}</h3>
                <p className="text-[20px] text-black/80">{goal.description}</p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                <div className="w-full sm:w-[368px] flex flex-col gap-3">
                  <div className="flex justify-between">
                    <p>Progress</p>
                    <p>{goal.progresss}%</p>
                  </div>
                  <div className="bg-[#d9d9d9] h-[12px] rounded-[10px]">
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
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 sm:gap-[100px]">
                  <Link
                    to={`/progress/${goal._id}`}
                    className="flex items-center gap-3 p-4 bg-[#0585cd] rounded-[10px]"
                  >
                    <img src={pen} alt="" />
                    <p className="text-white text-[20px] font-semibold">Edit</p>
                  </Link>

                  <button
                    onClick={() => handleDelete(goal._id)}
                    className="flex items-center gap-3 p-4 border border-[#0585cd] rounded-[10px]"
                  >
                    <img src={can} alt="" />
                    <p className="text-[#0585cd] text-[20px] font-semibold">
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

export default AllGoals;
