import { useState } from "react";
import SearchBar from "../components/SearchBar";
import JobFeed from "../components/JobFeed";

const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <section className="px-4 py-10 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-blue-600 text-center">Find Your Next Remote Job</h1>
      <p className="text-center text-gray-600 mt-2">Powered by AI and real-time job data</p>

      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <JobFeed searchTerm={searchTerm} />
    </section>
  );
};

export default Home;
