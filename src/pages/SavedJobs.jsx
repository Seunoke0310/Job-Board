
const SavedJobs = () => {
  const savedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];

  return (
    <div className="max-w-6xl mx-auto mt-10 px-4">
      <h2 className="text-xl font-bold mb-6">Saved Jobs</h2>
      {savedJobs.length === 0 ? (
        <p>No saved jobs yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedJobs.map((job) => (
            <div key={job.id} className="p-4 border rounded">{job.title}</div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedJobs;
