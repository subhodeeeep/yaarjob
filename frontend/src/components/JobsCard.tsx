import type { Job } from "../types/jobsType";

type JobCardProps = {
  job: Job;
};

const JobsCard = ({job} : JobCardProps) => {
return (
    <div className="card">
            <h3 className="font-bold text-lg">{job.title}</h3>
            <h6 className="text-gray-600">{job.company}</h6>
            <p className="text-sm text-gray-500">{job.location}</p>
            <p className="text-xs text-blue-800 inline-block">{job.type}</p>
    </div>
  )
}

export default JobsCard
