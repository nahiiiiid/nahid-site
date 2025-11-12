import { Mail } from "lucide-react";

const ContactSection = () => (
  <div className="p-6 md:p-10 dark:bg-gray-900 bg-white rounded-xl shadow-lg border dark:border-gray-800 border-gray-200">
    <h2 className="text-3xl font-bold mb-6 dark:text-blue-400 text-blue-600 border-b pb-2 dark:border-gray-700 border-gray-200">
      <Mail className="inline-block mr-2" size={24} />
      Get In Touch
    </h2>
    <form className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium dark:text-gray-300 text-gray-700 mb-1">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Your Name"
          className="w-full px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700 dark:text-white bg-gray-50 border-gray-300 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium dark:text-gray-300 text-gray-700 mb-1">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="your.email@example.com"
          className="w-full px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700 dark:text-white bg-gray-50 border-gray-300 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium dark:text-gray-300 text-gray-700 mb-1">Message</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          placeholder="Type your message here..."
          className="w-full px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700 dark:text-white bg-gray-50 border-gray-300 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
        ></textarea>
      </div>
      <button
        type="submit"
        className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition duration-300 dark:bg-blue-700 dark:hover:bg-blue-600"
        onClick={(e) => {
          e.preventDefault();
          console.log("Form submitted! (Placeholder - Replace with real API endpoint)");
        }}
      >
        Send Message
      </button>
    </form>
  </div>
);

export default ContactSection;
