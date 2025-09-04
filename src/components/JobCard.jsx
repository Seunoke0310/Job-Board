import { useState, useEffect } from "react";
import { FaRegBookmark, FaBookmark } from "react-icons/fa";

const JobCard = ({ job }) => {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];
    setSaved(savedJobs.some((j) => j.id === job.id));
  }, [job.id]);

  const handleSave = () => {
    const savedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];

    if (!saved) {
      localStorage.setItem("savedJobs", JSON.stringify([...savedJobs, job]));
    } else {
      const updated = savedJobs.filter((j) => j.id !== job.id);
      localStorage.setItem("savedJobs", JSON.stringify(updated));
    }

    setSaved(!saved);
  };

  const postedDate = new Date(job.publication_date).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-all p-6 w-full max-w-md mx-auto relative flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
      {/* Save Icon */}
      <button
        onClick={handleSave}
        className="absolute top-4 right-4 text-gray-400 hover:text-blue-600 transition"
        aria-label="Save job"
      >
        {saved ? <FaBookmark className="w-5 h-5" /> : <FaRegBookmark className="w-5 h-5" />}
      </button>

      {/* Job Info */}
      <div className="flex-1">
        <div className="flex flex-col gap-1">
          <h3 className="text-base sm:text-lg font-semibold text-gray-800 leading-snug pt-2">
            {job.title}
          </h3>
          <p className="text-sm text-gray-600">{job.company_name}</p>
        </div>

        {/* Meta Info */}
        <div className="flex flex-col gap-1 text-xs text-gray-500 mt-2">
          <div className="flex flex-wrap gap-2">
            <span className="bg-gray-100 px-2 py-1 rounded-full">{job.category}</span>
            <span className="bg-gray-100 px-2 py-1 rounded-full">{job.job_type}</span>
          </div>
          <span className="text-gray-400 pt-2">📅 {postedDate}</span>
        </div>

        {/* CTA */}
        <div className="mt-4">
          <a
            href={job.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-blue-600 text-sm font-medium hover:underline"
          >
            View Job →
          </a>
        </div>
      </div>
    </div>
  );
};

export default JobCard;

