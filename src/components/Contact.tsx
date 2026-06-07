import React, { useState } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";

interface formDataProps {
  name: string;
  email: string;
  message: string;
}

type submitStatusProp = "success" | "error" | null;

export default function Contact() {
  const [formData, setFormData] = useState<formDataProps>({
    name: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<submitStatusProp>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log("Form submitted:", formData);
      setSubmitStatus("success");
      setFormData({ name: "", email: "", message: "" });

      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error) {
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactLinks = [
    {
      name: "EMAIL",
      url: "mailto:opeoluwabello44@gmail.com",
      icon: ArrowUpRight,
    },
    {
      name: "GITHUB",
      url: "  https://github.com/opeoluwa44",
      icon: ArrowUpRight,
    },
    {
      name: "LINKEDIN",
      url: "https://www.linkedin.com/in/opeoluwa-bello-1a7850115/",
      icon: ArrowUpRight,
    },
  ];

  return (
    <section
      className="w-full bg-[#0a0a0a] text-neutral-200 py-32 border-t border-neutral-900"
      id="contact"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
          {/* Left Column - Contact Info */}
          <div className="flex flex-col justify-between h-full space-y-12">
            <div className="space-y-6">
              <h2 className="text-sm font-bold tracking-widest uppercase text-neutral-500">
                05 / Let&apos;s Connect
              </h2>
              <p className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight uppercase font-sans tracking-tight text-white">
                Let&apos;s
                <br />
                Talk
              </p>
              <p className="text-neutral-400 text-base max-w-md">
                Have a project in mind? I&apos;m always open to discussing new
                opportunities and collaborations.
              </p>
            </div>

            {/* Contact Links */}
            <div className="flex flex-col items-start gap-4 pt-12 md:pt-0">
              {contactLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-tighter text-neutral-400 hover:text-white transition-all duration-300"
                >
                  <span className="group-hover:translate-x-2 transition-transform duration-300">
                    {link.name}
                  </span>
                  <link.icon
                    className="w-6 h-6 md:w-8 md:h-8 opacity-0 group-hover:opacity-100 group-hover:rotate-45 transition-all duration-300"
                    strokeWidth={1.5}
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="flex flex-col justify-center">
            <form onSubmit={handleSubmit} className="space-y-10 w-full">
              {/* Honeypot field for spam protection */}
              <input
                type="text"
                name="_gotcha"
                style={{ display: "none" }}
                tabIndex={-1}
                autoComplete="off"
              />

              {/* Name Field */}
              <div className="relative group z-0 w-full">
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="block py-4 px-0 w-full text-xl md:text-2xl text-white bg-transparent border-0 border-b-2 border-neutral-700 focus:border-white appearance-none focus:outline-none focus:ring-0 peer transition-colors"
                  placeholder=" "
                  required
                />
                <label
                  htmlFor="name"
                  className="peer-focus:font-medium absolute text-lg md:text-xl text-neutral-500 duration-300 transform -translate-y-8 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-white peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-8"
                >
                  Your Name
                </label>
              </div>

              {/* Email Field */}
              <div className="relative group z-0 w-full">
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="block py-4 px-0 w-full text-xl md:text-2xl text-white bg-transparent border-0 border-b-2 border-neutral-700 focus:border-white appearance-none focus:outline-none focus:ring-0 peer transition-colors"
                  placeholder=" "
                  required
                />
                <label
                  htmlFor="email"
                  className="peer-focus:font-medium absolute text-lg md:text-xl text-neutral-500 duration-300 transform -translate-y-8 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-white peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-8"
                >
                  Your Email
                </label>
              </div>

              {/* Message Field */}
              <div className="relative group z-0 w-full">
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="block py-4 px-0 w-full text-xl md:text-2xl text-white bg-transparent border-0 border-b-2 border-neutral-700 focus:border-white appearance-none focus:outline-none focus:ring-0 peer resize-none transition-colors"
                  placeholder=" "
                  required
                  rows={4}
                />
                <label
                  htmlFor="message"
                  className="peer-focus:font-medium absolute text-lg md:text-xl text-neutral-500 duration-300 transform -translate-y-8 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-white peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-8"
                >
                  Tell me about your project
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="group w-full py-6 md:py-8 text-xl md:text-2xl font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-between px-8 bg-white text-black hover:bg-neutral-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="flex items-center gap-3">
                  {isSubmitting ? "Sending..." : "Send Message"}
                </span>
                <ArrowRight
                  className="w-6 h-6 md:w-8 md:h-8 group-hover:translate-x-2 transition-transform"
                  strokeWidth={2}
                />
              </button>

              {/* Status Messages */}
              {submitStatus === "success" && (
                <div className="mt-4 p-4 bg-green-500/10 border border-green-500/20 rounded-lg text-green-400 text-center">
                  ✓ Message sent successfully! I&apos;ll get back to you soon.
                </div>
              )}

              {submitStatus === "error" && (
                <div className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-center">
                  ✗ Failed to send message. Please try again or email me
                  directly.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
