import React, { useState } from "react";
import ladda from "../assets/amico.png";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const NewGoal = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [progress, setProgress] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newGoal = { title, description, progress: Number(progress) };

    try {
      const res = await fetch(
        "https://backend-project-czrv.onrender.com/api/goals/",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newGoal),
        },
      );

      if (res.ok) {
        toast.success("GOAL CREATED SUCCESSFULLY");
        setTimeout(() => navigate("/ongoing"), 2000);
      } else {
        toast.error("FAILED TO CREATE GOAL");
      }
    } catch {
      toast.error("NETWORK ERROR, TRY AGAIN");
    }
  };

  return (
    <div
      className="
        flex flex-col lg:flex-row
        gap-10
        mx-4 sm:mx-8 lg:mx-[100px]
        my-10
        items-start
      "
    >
      <form
        onSubmit={handleSubmit}
        className="
          w-full lg:w-[656px]
          bg-[#0585cd29]
          p-6 sm:p-10
          flex flex-col gap-10
        "
      >
        <input
          type="text"
          placeholder="Goal Title"
          className="w-full sm:w-[329px] p-3 border border-[#0585cd] rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          rows="8"
          placeholder="Goal Description"
          className="w-full p-3 border border-[#0585cd] rounded"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="number"
          placeholder="Current Goal Progress (over 100%)"
          className="w-full sm:w-[329px] p-3 border border-[#0585cd] rounded"
          value={progress}
          min="0"
          max="100"
          required
          onChange={(e) => setProgress(e.target.value)}
        />

        <button
          type="submit"
          className="bg-[#0585cd] p-4 rounded-lg text-white font-semibold text-[18px]"
        >
          Create Goal
        </button>
      </form>

      <img
        src={ladda}
        alt="Illustration"
        className="w-full max-w-[400px] mx-auto"
      />
    </div>
  );
};

export default NewGoal;
