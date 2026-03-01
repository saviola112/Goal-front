// pages/ProgressPage.js
import React, { useState, useEffect } from "react";
import ladda from "../assets/amico.png";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const ProgressPage = () => {
  const { id } = useParams();
  const [goals, setGoals] = useState("");
  const [newProgress, setNewProgress] = useState("");

  const navigate = useNavigate();

  const fetchGoalById = async () => {
    try {
      const res = await fetch(
        `https://backend-project-czrv.onrender.com/api/goals/${id}`,
      );
      if (res.ok) {
        const data = await res.json();
        setGoals(data);
        setNewProgress(data.progress);
      } else {
        console.error("GOAL NOT FOUND");
      }
    } catch (error) {
      console.error("ERROR WHILE FETCHING GOAL", error);
    }
  };

  useEffect(() => {
    fetchGoalById();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const update = await fetch(
        `https://backend-project-czrv.onrender.com/api/goals/${id}/progressupdate`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ progress: Number(newProgress) }),
        },
      );

      if (update.ok) {
        navigate("/allgoals");
        toast.success("GOALS UPDATED SUCCESSFULLY");
      } else {
        toast.error("FAILED TO UPDATE GOAL");
      }
    } catch (error) {
      console.error("Error updating Goal", error);
    }
  };

  return (
    <div
      className="newgoal my-[48px] mx-[100px] flex items-start gap-5
                    sm:mx-5 sm:flex-col
                    md:mx-[40px]
                    lg:mx-[100px]"
    >
      <form onSubmit={handleSubmit} className="new-forms text-left w-full">
        <h2
          className="font-bold text-4xl text-black m-0
                       sm:text-3xl"
        >
          Progress
        </h2>

        <div className="uper-form mt-6">
          <div className="goal-t mb-4">
            <h4 className="text-base font-normal text-black/70">Goal Title</h4>
            <p className="text-base font-semibold text-black">{goals.title}</p>
          </div>

          <div className="goal-d">
            <h4 className="text-base font-normal text-black/70">
              Goal Description
            </h4>
            <p className="text-base font-normal text-black leading-[19.5px]">
              {goals.description}
            </p>
          </div>
        </div>

        <div
          className="lower-form flex flex-col items-start w-[656px] bg-[#0585cd29]
                        p-[60px_50px] gap-[66px]
                        sm:w-full sm:p-6
                        md:w-[656px]"
        >
          <input
            type="number"
            placeholder="Goal Progress"
            className="w-[329px] px-[10px] py-[15px] rounded-[5px]
                       border border-[#0585cd] bg-[#0585cd05]
                       placeholder:text-black/70
                       sm:w-full"
            value={newProgress}
            onChange={(e) => {
              const value = Number(e.target.value);
              if (value >= 0 && value <= 100) {
                setNewProgress(e.target.value);
              }
            }}
            min="0"
            max="100"
            required
          />

          <div
            className="progress w-[368px] flex flex-col items-start gap-3
                          sm:w-full"
          >
            <div
              className="progress-text flex items-start gap-[265px]
                            sm:gap-4 sm:justify-between sm:w-full"
            >
              <p className="m-0 text-base font-normal text-black/80">
                Progress
              </p>
              <p className="m-0 text-base font-normal text-black/80">
                {newProgress}%
              </p>
            </div>

            <div className="loader-con bg-[#d9d9d9] w-full h-3 rounded-[10px]">
              <div
                className="loader-bar h-3 rounded-[10px]"
                style={{
                  width: `${newProgress}%`,
                  backgroundColor:
                    newProgress <= 30
                      ? "#FF0000CC"
                      : newProgress <= 60
                        ? "#FFA500"
                        : newProgress <= 90
                          ? "#90EE90"
                          : "#339933",
                }}
              ></div>
            </div>
          </div>

          <button
            type="submit"
            className="bg-[#0585cd] px-4 py-4 rounded-[10px]
                       text-white font-semibold text-xl cursor-pointer
                       sm:w-full sm:text-lg"
          >
            Update Progress
          </button>
        </div>
      </form>

      <span className="sm:hidden md:block">
        <img src={ladda} alt="" />
      </span>
    </div>
  );
};

export default ProgressPage;
