import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  MessageCircle,
  CheckCircle,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  /* ✅ Handle Input */
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  /* ✅ Send to WhatsApp */
  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, subject, message } = formData;

    const whatsappNumber = "917095301077"; // 91 + number (no +)

    const text = `
Hello Dikota Team 👋

Name: ${name}
Email: ${email}
Course: ${subject}

Message:
${message}
    `;

    const encodedText = encodeURIComponent(text);

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedText}`;

    window.open(whatsappURL, "_blank");

    // Success UI
    setSubmitted(true);

    // Reset
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    }, 2000);
  };

  /* ✅ Contact Info */
  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["+91 70953 01077"],
      color:
        "bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
    },
    {
      icon: Mail,
      title: "Email",
      details: ["dikotaofficial@gmail.com"],
      color:
        "bg-orange-100 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400",
    },
  ];

  return (
    <section
      id="contact"
      className="py-24 bg-slate-50 dark:bg-gray-950 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center bg-orange-100 dark:bg-orange-500/10
          text-orange-600 dark:text-orange-400 px-4 py-1.5 rounded-full text-sm font-bold mb-4">

            <Sparkles className="w-4 h-4 mr-2" />
            Connect With Us
          </span>

          <h2 className="text-4xl font-black text-gray-900 dark:text-white mb-4">
            Let's <span className="text-orange-500">Collaborate</span>
          </h2>

          <p className="text-gray-600 dark:text-gray-400">
            Have a project or want to join a course? Reach out!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* FORM */}
          <div className="bg-white dark:bg-gray-900 p-8 rounded-[2.5rem] shadow-xl border">

            {submitted ? (
              <div className="text-center py-20">

                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-12 h-12 text-green-500" />
                </div>

                <h4 className="text-2xl font-black">
                  Redirecting to WhatsApp...
                </h4>

              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">

                <div className="grid sm:grid-cols-2 gap-6">

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Full Name"
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-gray-800 border focus:border-orange-500 outline-none"
                  />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Email Address"
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-gray-800 border focus:border-orange-500 outline-none"
                  />

                </div>

                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-gray-800 border focus:border-orange-500 outline-none"
                >
                  <option value="">Choose Course</option>
                  <option value="MERN Stack">MERN Stack</option>
                  <option value="Video Editing">Video Editing</option>
                  <option value="Fashion Design">Fashion Designing</option>
                </select>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  placeholder="How can we help you?"
                  className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-gray-800 border focus:border-orange-500 outline-none resize-none"
                />

                <button
                  type="submit"
                  className="w-full bg-orange-500 text-white py-5 rounded-2xl font-black text-lg hover:bg-orange-600 transition flex items-center justify-center"
                >
                  Send Message
                  <Send className="ml-2 w-5 h-5" />
                </button>

              </form>
            )}

          </div>

          {/* INFO + WHATSAPP */}
          <div className="flex flex-col gap-6">

            <div className="grid sm:grid-cols-2 gap-4">

              {contactInfo.map((info, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-gray-900 border rounded-[2rem] p-6 shadow-sm"
                >

                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${info.color}`}
                  >
                    <info.icon className="w-6 h-6" />
                  </div>

                  <h4 className="font-black mb-1">{info.title}</h4>

                  {info.details.map((d, i) => (
                    <p key={i} className="text-gray-500 text-sm">
                      {d}
                    </p>
                  ))}

                </div>
              ))}

            </div>

            {/* WHATSAPP BOX */}
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-[2.5rem]
            p-8 text-white shadow-xl text-center">

              <MessageCircle className="w-10 h-10 mx-auto mb-4" />

              <h4 className="text-2xl font-black mb-2">
                WhatsApp Us
              </h4>

              <p className="mb-6 text-sm opacity-90">
                Instant support ke liye chat karein
              </p>

              <a
                href="https://wa.me/917095301077"
                target="_blank"
                rel="noreferrer"
                className="bg-white text-green-600 px-10 py-4 rounded-2xl font-black inline-block"
              >
                Start Conversation
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;