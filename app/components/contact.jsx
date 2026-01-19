export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-black text-white flex items-center justify-center px-6"
    >
      <div className="max-w-xl w-full">
        <h2 className="text-3xl font-bold mb-6 text-center">
          Contact Me
        </h2>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded bg-gray-900 border border-gray-700 focus:outline-none focus:border-white"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded bg-gray-900 border border-gray-700 focus:outline-none focus:border-white"
          />

          <textarea
            placeholder="Your Message"
            rows="5"
            className="w-full p-3 rounded bg-gray-900 border border-gray-700 focus:outline-none focus:border-white"
          />

          <button
            type="submit"
            className="w-full bg-white text-black py-3 rounded font-semibold hover:bg-gray-200 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
