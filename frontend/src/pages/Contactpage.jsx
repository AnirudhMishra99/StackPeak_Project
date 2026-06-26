import { useState } from "react";
import { sendContact } from "../services/contactApi";

function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // function handleSubmit(e) {
  //   e.preventDefault();
  //   alert("Message Sent 🚀");
  //   setForm({ name: "", email: "", message: "" });
  // }
  async function handleSubmit(e) {
  e.preventDefault();

  try {
    const response = await sendContact(form);

    alert(response.message || "Message Sent Successfully 🚀");

    setForm({
      name: "",
      email: "",
      message: "",
    });

  } catch (error) {
    console.log(error);

    alert("Failed to send message");
  }
}

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-indigo-100 flex items-center justify-center px-4 rounded-2xl">
      {/* MAIN CARD */}
      <div className="max-w-6xl w-full grid md:grid-cols-2 bg-white/70 backdrop-blur-lg shadow-2xl rounded-3xl overflow-hidden mb-24">
        {/* LEFT SIDE (INFO PANEL) */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white p-10 flex flex-col justify-between ">
          <div>
            <h1 className="text-4xl font-bold mb-4">Let’s Talk 👋</h1>

            <p className="text-blue-100 mb-8">
              Find jobs and grow your career with StackPeak. We’re here to help
              you at every step.
            </p>

            <div className="space-y-4 text-sm">
              <p>📧 support@stackpeak.com</p>
              <p>📞 +91 9876543210</p>
              <p>📍 India</p>
            </div>
          </div>

          {/* Bottom small note */}
          <p className="text-xs text-blue-200 mt-10">
            We usually respond within 24 hours.
          </p>
        </div>

        {/* RIGHT SIDE (FORM) */}
        <form onSubmit={handleSubmit} className="p-10 space-y-5">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Send Message
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
              required
            />

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Your Email"
              className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
              required
            />
          </div>

          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Write your message..."
            rows="5"
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            required
          ></textarea>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition duration-300"
          >
            Send Message 🚀
          </button>
        </form>
      </div>
    </div>
  );
}

export default ContactPage;