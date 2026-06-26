import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import FadeSection from "../components/FadeSection";
import job from "../assets/job.png";
import axios from "axios";

function HomePage() {
  const [searchText, setSearchText] = useState("");
  const navigate = useNavigate();
const [latestJobs, setLatestJobs] = useState([]);

useEffect(() => {
  fetchLatestJobs();
}, []);

async function fetchLatestJobs() {
  try {
    const response = await axios.get(
      "http://localhost:5024/api/v1/job/get"
    );

    const jobs = response.data.jobs || [];

    const latestThreeJobs = jobs
      .sort(
        (a, b) =>
          new Date(b.createdAt) -
          new Date(a.createdAt)
      )
      .slice(0, 3);

    setLatestJobs(latestThreeJobs);

  } catch (error) {
    console.log("API Error:", error);
  }
}
  function goToBrowse() {
    navigate(`/browse?q=${encodeURIComponent(searchText)}&city=all&type=all`);
  }

  // 🔥 Animated placeholder
  const jobTitles = [
    "Web Development",
    "React Developer",
    "Java Backend",
    "Frontend Developer",
    "Backend Developer",
    "UI/UX Designer"
  ];

  const [placeholder, setPlaceholder] = useState("");
  const [index, setIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentText = jobTitles[index];

    if (charIndex < currentText.length) {
      const timeout = setTimeout(() => {
        setPlaceholder((prev) => prev + currentText[charIndex]);
        setCharIndex((prev) => prev + 1);
      }, 50);

      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setPlaceholder("");
        setCharIndex(0);
        setIndex((prev) => (prev + 1) % jobTitles.length);
      }, 2000);

      return () => clearTimeout(timeout);
    }
  }, [charIndex, index]);

  return (
    <div className="bg-gray-50 rounded-t-2xl">

      {/* 🔥 HERO */}
      <section className="py-16 bg-gradient-to-r from-blue-200 to-indigo-500 rounded-t-2xl">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center gap-12">

          {/* Left */}
          <div className="text-center md:text-left">
            <p className="text-sm font-semibold text-blue-600 mb-2">
              Public Job Portal
            </p>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Find Your Dream Job
            </h1>

            <p className="text-gray-600 mb-8">
              Search jobs by keyword, city, and job type.
            </p>

            <div className="flex flex-col md:flex-row gap-3 max-w-xl">
              <input
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder={`Search jobs like ${placeholder}...`}
                className="flex-1 px-4 py-3 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-900"
              />

              <button
                onClick={goToBrowse}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
              >
                Search Jobs
              </button>
            </div>
          </div>

          {/* Right */}
          <div className="flex justify-center relative">
            <img
              src={job}
              alt="Job"
              className="w-[300px] md:w-[450px] animate-float"
            />
            <div className="absolute w-60 h-60 bg-blue-400 opacity-30 blur-3xl rounded-full"></div>
          </div>

        </div>
      </section>

      {/* JOB CATEGORIES */}
      <section className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-2xl font-bold text-center mb-10">
          Browse Jobs by Category
        </h2>

        <FadeSection>
          <div className="grid md:grid-cols-4 gap-6 text-center">
            {["💻 IT Jobs","📊 Finance","🎨 Design","📢 Marketing","⚙ Engineering","🏥 Healthcare","📚 Education","🧾 Accounting"].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow hover:shadow-xl hover:scale-105 transition">
                {item}
              </div>
            ))}
          </div>
        </FadeSection>
      </section>

<section className="max-w-6xl mx-auto py-16 px-6">

  <div className="flex justify-between items-center mb-10">

    <h2 className="text-2xl font-bold">
      Latest Jobs
    </h2>

    <button
      onClick={() => navigate("/jobs")}
      className="text-blue-600 font-semibold hover:text-blue-700"
    >
      View All Jobs →
    </button>

  </div>

  <FadeSection>

    <div className="grid md:grid-cols-3 gap-6">

      {latestJobs.length > 0 ? (

        latestJobs.map((job) => (

          <div
            key={job.id}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
          >

            <h3 className="font-semibold text-lg mb-2">
              {job.title}
            </h3>

            <p className="text-gray-500 text-sm">
              {job.location} • {job.jobType}
            </p>

            <p className="text-gray-600 text-sm mt-3 line-clamp-2">
              {job.description}
            </p>

  <button
  onClick={() => {
    navigate(`/jobs/${job.id}`);
  }}
  className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
>
  Apply Now
</button>

          </div>
        ))

      ) : (

        <div className="col-span-3 text-center text-gray-500">
          No Jobs Available
        </div>

      )}

    </div>

  </FadeSection>
</section>

{/* PLATFORM STATS */}
<section className="bg-gray-100 py-16">
<FadeSection>
  <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 text-center gap-8">

    <div>
      <h2 className="text-3xl font-bold text-blue-600">5000+</h2>
      <p className="text-gray-600">Jobs Posted</p>
    </div>

    <div>
      <h2 className="text-3xl font-bold text-blue-600">1200+</h2>
      <p className="text-gray-600">Companies</p>
    </div>

    <div>
      <h2 className="text-3xl font-bold text-blue-600">8000+</h2>
      <p className="text-gray-600">Candidates</p>
    </div>

    <div>
      <h2 className="text-3xl font-bold text-blue-600">3500+</h2>
      <p className="text-gray-600">Successful Hires</p>
    </div>

  </div>
</FadeSection>
</section>


{/* TOP COMPANIES */}
<section className="bg-white py-16">

  <div className="max-w-6xl mx-auto px-6">

    <h2 className="text-2xl font-bold text-center mb-10">
      Top Companies Hiring
    </h2>
<FadeSection>
    <div className="grid md:grid-cols-4 gap-6 text-center">

      <div className="bg-gray-100 p-6 rounded-lg hover:shadow-md transition">
        <h3 className="font-semibold">Google</h3>
        <p className="text-sm text-gray-500">10 Jobs</p>
      </div>

      <div className="bg-gray-100 p-6 rounded-lg hover:shadow-md transition">
        <h3 className="font-semibold">Microsoft</h3>
        <p className="text-sm text-gray-500">8 Jobs</p>
      </div>

      <div className="bg-gray-100 p-6 rounded-lg hover:shadow-md transition">
        <h3 className="font-semibold">TCS</h3>
        <p className="text-sm text-gray-500">15 Jobs</p>
      </div>

      <div className="bg-gray-100 p-6 rounded-lg hover:shadow-md transition">
        <h3 className="font-semibold">Infosys</h3>
        <p className="text-sm text-gray-500">12 Jobs</p>
      </div>

    </div>
</FadeSection>
  </div>

</section>

      {/* HOW IT WORKS */}
      <section className="max-w-6xl mx-auto py-16 px-6">

        <h2 className="text-2xl font-bold text-center mb-12">
          How StackPeak Works
        </h2>
<FadeSection>
        <div className="grid md:grid-cols-3 gap-8 text-center">

          <div>
            <h3 className="font-semibold mb-2">Search Jobs</h3>
            <p className="text-gray-500 text-sm">
              Use keyword search to find the best jobs.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Apply Online</h3>
            <p className="text-gray-500 text-sm">
              Apply quickly with your profile.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Get Hired</h3>
            <p className="text-gray-500 text-sm">
              Companies contact you for interviews.
            </p>
          </div>

        </div>
        </FadeSection>
      </section>
      {/* CTA */}
      <section className="text-center py-16 bg-blue-500 text-white rounded-2xl">
        <FadeSection>
          <h2 className="text-3xl font-bold mb-4">
            Start Your Career Today
          </h2>
          <p className="mb-6">
            Browse thousands of jobs on StackPeak.
          </p>
          <button
            onClick={() => navigate("/jobs")}
            className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold"
          >
            Browse Jobs
          </button>
        </FadeSection>
      </section>

    </div>
  );
}

export default HomePage;