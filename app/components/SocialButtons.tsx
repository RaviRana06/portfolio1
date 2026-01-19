"use client";

export default function SocialButtons() {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">
      <a
        href="https://wa.me/9110022897"
        target="_blank"
        className="bg-green-500 text-white px-4 py-2 rounded-full shadow-lg hover:scale-105 transition"
      >
        WhatsApp
      </a>

      <a
        href="https://linkedin.com/in/ravi-shankar-kumar-777575297"
        target="_blank"
        className="bg-blue-600 text-white px-4 py-2 rounded-full shadow-lg hover:scale-105 transition"
      >
        LinkedIn
      </a>
    </div>
  );
}
