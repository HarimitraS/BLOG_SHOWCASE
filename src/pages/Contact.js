import React from 'react';

const Contact = () => {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-4xl font-bold mb-6 text-gray-800">Contact Us</h1>
      <p className="text-lg text-gray-700 leading-relaxed mb-6">
        We'd love to hear from you! Whether you have questions, feedback, or want to collaborate, feel free to reach out.
      </p>
      <form className="max-w-md mx-auto">
        <label className="block mb-2 text-gray-700 font-semibold" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          type="text"
          className="w-full px-4 py-2 mb-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Your name"
        />
        <label className="block mb-2 text-gray-700 font-semibold" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          className="w-full px-4 py-2 mb-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Your email"
        />
        <label className="block mb-2 text-gray-700 font-semibold" htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          rows="5"
          className="w-full px-4 py-2 mb-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Your message"
        ></textarea>
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition-colors duration-200"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;
