import React from 'react';

const Contact = () => {
  return (
    <div className="bg-black text-white py-16 px-6 md:px-20">
      <h2 className="text-4xl font-bold text-amber-600 mb-4">Get In Touch</h2>
      <p className="text-lg mb-10 text-gray-300">
        Ready to bring your vision to life? Let's start a conversation.
      </p>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Contact Info */}
        <div className="space-y-6">
          <div>
            <h4 className="text-orange-400 font-semibold">Email</h4>
            <p className="text-gray-300">contact@thampuranproductions.com</p>
          </div>
          <div>
            <h4 className="text-orange-400 font-semibold">Phone</h4>
            <p className="text-gray-300">+91 98765 43210</p>
          </div>
          <div>
            <h4 className="text-orange-400 font-semibold">Location</h4>
            <p className="text-gray-300">Kochi, Kerala, India</p>
          </div>
        </div>

        {/* Contact Form */}
        <form className="space-y-6">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 bg-gray-800 text-white border border-gray-600 rounded"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 bg-gray-800 text-white border border-gray-600 rounded"
          />
          <input
            type="tel"
            placeholder="Phone Number"
            className="w-full p-3 bg-gray-800 text-white border border-gray-600 rounded"
          />
          <textarea
            rows="4"
            placeholder="Tell us about your project"
            className="w-full p-3 bg-gray-800 text-white border border-gray-600 rounded"
          ></textarea>
          <button
            type="submit"
            className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-3 px-6 rounded"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;