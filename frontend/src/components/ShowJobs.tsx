import { useEffect, useState } from "react";
import JobsCard from "../components/JobsCard";
import { getJobs } from "../api/getJobs";
import type { Job } from "../types/jobsType";


function ShowJobs({ search }: { search: string }) {

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [jobs, setJobs] = useState<Job[]>([]);
  

  useEffect(()=>{
    setLoading(true);

    getJobs()
      .then((data)=> setJobs(data))
      .catch((err)=> setError(err.message))
      .finally(()=> setLoading(false));

  },[]);

  const filteredJobs = jobs.filter((job) => 
    job.title.toLowerCase().includes(search.toLowerCase()) ||
    job.company.toLowerCase().includes(search.toLowerCase()) ||
    job.location.toLowerCase().includes(search.toLowerCase())
  );

  if(loading) return <p>Loading jobs...</p>;
  if (error)return  <p>{error}</p>;


  return (
    <>
    <div className="flex gap-2">
      {filteredJobs.map((job, index) => (
        <JobsCard key={index} job={job} />
      ))}
    </div>
    </>
  )
}

export default ShowJobs
