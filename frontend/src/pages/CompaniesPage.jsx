// const companies = [
//   { name: 'StackPeak Labs', role: 'Product Engineering', city: 'Bangalore' },
//   { name: 'Prime Systems', role: 'Data Platform', city: 'Hyderabad' },
//   { name: 'NexaBridge', role: 'Cloud Services', city: 'Gurgaon' },
// ]

// function CompaniesPage() {
//   return (
//     <section>
//       <h1 className="pp-page-title">Companies</h1>
//       <div className="pp-list">
//         {companies.map((company) => (
//           <article className="pp-card" key={company.name}>
//             <h2>{company.name}</h2>
//             <p>
//               {company.role} - {company.city}
//             </p>
//           </article>
//         ))}
//       </div>
//     </section>
//   )
// }

// export default CompaniesPage

// const companies = [
//   { name: 'StackPeak Labs', role: 'Product Engineering', city: 'Bangalore' },
//   { name: 'Prime Systems', role: 'Data Platform', city: 'Hyderabad' },
//   { name: 'NexaBridge', role: 'Cloud Services', city: 'Gurgaon' },
// ]

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import authApi from "../services/authApi";

function CompaniesPage() {

  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    fetchCompanies();
  }, []);

  async function fetchCompanies() {
    try {
      const response = await authApi.get("/company/get");

      console.log(response.data);

      setCompanies(response.data.companies || []);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <section>
      <h1 className="pp-page-title">Companies</h1>

     <div className="grid md:grid-cols-4 gap-20 mt-5">
  {companies.map((company) => (
    <div
      key={company.id}
      className="bg-white rounded-2xl shadow-md p-6  hover:shadow-xl hover:-translate-y-1 transition"
    >
      <div className="flex items-center gap-4 mb-4">
       

        <div>
          <h2 className="text-xl font-bold text-gray-800 mb-3 ml-15 underline">
            {company.name}
          </h2>

          <p className="text-gray-500 text-sm">
            {company.location}
          </p>
        </div>
      </div>

      <p className="text-gray-600 line-clamp-3 mb-4">
        {company.description || "No description available"}
      </p>

      <Link
        to={`/company/${company.id}`}
        className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
      >
        View Jobs
      </Link>
    </div>
  ))}
</div>
    </section>
  );
}

export default CompaniesPage;

