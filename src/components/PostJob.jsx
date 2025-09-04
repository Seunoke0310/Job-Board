import { useState } from "react";

const PostJob = () => {
  const [formData, setFormData] = useState({
    company: "",
    title: "",
    category: "",
    type: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const existingJobs = JSON.parse(localStorage.getItem("postedJobs")) || [];
    const newJob = {
      ...formData,
      id: Date.now(),
      publication_date: new Date().toISOString(),
    };
    localStorage.setItem("postedJobs", JSON.stringify([newJob, ...existingJobs]));
    alert("Job posted successfully!");
    setFormData({ company: "", title: "", category: "", type: "", description: "" });
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow mt-10">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Post a New Job</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="company" placeholder="Company Name" value={formData.company} onChange={handleChange} className="w-full border px-4 py-2 rounded" required />
        <input name="title" placeholder="Job Title" value={formData.title} onChange={handleChange} className="w-full border px-4 py-2 rounded" required />
        <input name="category" placeholder="Job Category" value={formData.category} onChange={handleChange} className="w-full border px-4 py-2 rounded" required />
        <select name="type" value={formData.type} onChange={handleChange} className="w-full border px-4 py-2 rounded" required>
          <option value="">Select Job Type</option>
          <option value="Full-Time">Full-Time</option>
          <option value="Part-Time">Part-Time</option>
          <option value="Contract">Contract</option>
        </select>
        <textarea name="description" placeholder="Job Description" value={formData.description} onChange={handleChange} className="w-full border px-4 py-2 rounded h-32" required />
        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">Post Job</button>
      </form>
    </div>
  );
};

export default PostJob;
