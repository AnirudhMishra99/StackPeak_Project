import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function CompanyJobsPage() {
  const { companyId } = useParams();

  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetchJobs();
  }, []);

  async function fetchJobs() {
    try {
      const res = await axios.get(
        `http://localhost:5024/api/v1/job/company/${companyId}`
      );

      console.log(res.data);

      setJobs(res.data.jobs || []);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <section className="max-w-6xl mx-auto py-10">

      <h1 className="text-3xl font-bold mb-6">
        Company Jobs
      </h1>

      <div className="grid md:grid-cols-4 gap-5">

        {jobs.map((job) => (
          <div
            key={job.id}
            className="bg-white shadow p-5 rounded-xl"
          >
            <h2 className="font-bold text-xl mb-1.5 underline">
              {job.title}
            </h2>

            <p>{job.location}</p>

            <p>{job.jobType}</p>

            <Link
              to={`/jobs/${job.id}`}
              className="bg-blue-600 text-white px-4 py-2 rounded inline-block mt-4"
            >
              View Details
            </Link>
          </div>
        ))}

      </div>

    </section>
  );
}

export default CompanyJobsPage;