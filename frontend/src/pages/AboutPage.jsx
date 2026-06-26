import FadeSection from "../components/FadeSection";
import aboutimage from "../assets/aboutimage.png";

function AboutPage() {
  return (
    <div className="bg-gray-50 min-h-screen rounded-t-2xl">
      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-blue-100 to-green-100 py-16 rounded-t-2xl">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            About StackPeak
          </h1>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            StackPeak is a modern job portal designed to connect talented
            individuals with top companies. Our mission is to simplify job
            searching and hiring using smart technology.
          </p>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="max-w-6xl mx-auto py-16 px-6 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-2xl font-bold mb-4">Who We Are</h2>
          <p className="text-gray-600 mb-4">
            StackPeak is built for students, job seekers, and professionals who
            are looking for the right opportunities. We provide a seamless
            platform where users can search jobs, apply easily, and track their
            applications.
          </p>
          <p className="text-gray-600">
            Whether you are a fresher or experienced professional, StackPeek
            helps you explore the best career paths.
          </p>
        </div>

        <div>
          <img 
          src={aboutimage} alt="aboutimage" className="w-90 h-auto object-contain rounded-4xl border-t-2 border-b-2 border-indigo-600 "
           />
        </div>
      </section>

      {/* OUR MISSION */}
<FadeSection>
      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold mb-6">Our Mission</h2>
          <p className="text-gray-600">
            Our mission is to bridge the gap between job seekers and recruiters
            by providing a simple, fast, and reliable platform. We aim to make
            job searching stress-free and efficient.
          </p>
        </div>
      </section>
</FadeSection>

      {/* FEATURES */}
<FadeSection>
      <section className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-2xl font-bold text-center mb-12">What We Offer</h2>

        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="font-semibold mb-2">Smart Job Search</h3>
            <p className="text-gray-500 text-sm">
              Search jobs by keywords, location, and job type easily.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="font-semibold mb-2">Easy Applications</h3>
            <p className="text-gray-500 text-sm">
              Apply to jobs quickly with a single click.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="font-semibold mb-2">Company Insights</h3>
            <p className="text-gray-500 text-sm">
              Explore companies and find the best fit for your career.
            </p>
          </div>
        </div>
      </section>
</FadeSection>
    </div>
  );
}

export default AboutPage;