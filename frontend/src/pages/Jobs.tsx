import { useState } from "react";
import ShowJobs  from "../components/ShowJobs";

function Jobs() {

  const [search, setSearch] = useState(""); 


  return (
    <>
    <h5 className="text-6xl font-bold mb-40">Find Jobs</h5>
    <input className="border border-gray-300 rounded-md p-2 mb-4 w-88"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      placeholder="Search jobs..."
    />
    <ShowJobs search={search} />
    </>
  )
}

export default Jobs
