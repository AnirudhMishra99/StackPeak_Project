import { useEffect, useState } from "react";
import { getAllContacts } from "../services/contactApi";
function AdminQueriesPage() {

  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    loadContacts();
  }, []);

  async function loadContacts() {
    try {
      const data = await getAllContacts();

      console.log(data);

      setContacts(data.contacts || []);

    } catch (error) {
      console.log(error);
    }
  }

  return (
    <section className="p-6">

      <h1 className="text-2xl font-bold mb-6">
        Student Queries
      </h1>

      <div className="overflow-x-auto">

        <table className="w-full border">

          <thead className="bg-gray-100">

            <tr>
              <th className="border p-3">Name</th>
              <th className="border p-3">Email</th>
              <th className="border p-3">Message</th>
              <th className="border p-3">Date</th>
            </tr>

          </thead>

          <tbody>

            {contacts.map((contact) => (

              <tr key={contact.id}>

                <td className="border p-3">
                  {contact.name}
                </td>

                <td className="border p-3">
                  {contact.email}
                </td>

                <td className="border p-3">
                  {contact.message}
                </td>

                <td className="border p-3">
  {new Date(contact.createdAt).toLocaleString("en-IN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  })}
</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </section>
  );
}

export default AdminQueriesPage;