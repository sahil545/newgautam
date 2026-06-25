import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { MapPin, Phone, Mail, Instagram } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: "", email: "", phone: "", message: "" });
        toast({
          title: "Success",
          description: data.message || "Thank you for reaching out. We'll be in touch soon!",
        });
        setTimeout(() => setSubmitted(false), 3000);
      } else {
        toast({
          title: "Error",
          description: data.message || "Failed to send your message. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Form submission error:", error);
      toast({
        title: "Error",
        description: "Failed to send your message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen" style={{ backgroundColor: "#f5f1e5" }}>
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <h1
            className="text-4xl md:text-5xl font-normal text-gray-900 mb-8 tracking-widest uppercase"
            style={{
              fontFamily: "adobe-caslon-pro, serif",
              letterSpacing: "8px",
            }}
          >
            Get In Touch
          </h1>
          <p
            className="text-lg text-gray-700 leading-relaxed"
            style={{
              fontFamily: "adobe-caslon-pro, serif",
              lineHeight: "1.8",
            }}
          >
            We'd love to hear from you. Reach out to us with any inquiries or project ideas.
          </p>
        </div>
      </section>

      {/* Map Section */}
      <section className="w-full h-96 md:h-[500px] lg:h-[600px] bg-gray-900">
        <iframe
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d82428.46!2d76.77193!3d30.79289!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fd3e7d3d3d3d3%3A0x390fd3e7d3d3d3d3!2sGautam%20%26%20Associates!5e0!3m2!1sen!2sin!4v1719064800000!5m2!1sen!2sin"
          title="Gautam & Associates Location"
        />
      </section>

      {/* Contact Info & Form Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left Column - Contact Information */}
            <div>
              {/* Office */}
              <div className="mb-16">
                <h2
                  className="text-2xl font-normal text-gray-900 mb-8 uppercase tracking-wider"
                  style={{
                    fontFamily: "adobe-caslon-pro, serif",
                    letterSpacing: "4px",
                  }}
                >
                  Office
                </h2>
                <div className="flex gap-4 mb-6">
                  <MapPin className="text-gray-900 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <p
                      className="text-gray-900 font-medium mb-2"
                      style={{ fontFamily: "adobe-caslon-pro, serif" }}
                    >
                      Tour Umbrella, SCO 29
                    </p>
                    <p
                      className="text-gray-700"
                      style={{ fontFamily: "adobe-caslon-pro, serif" }}
                    >
                      First Floor, Tribune Rd
                    </p>
                    <p
                      className="text-gray-700"
                      style={{ fontFamily: "adobe-caslon-pro, serif" }}
                    >
                      Sector 20D, Sector 20
                    </p>
                    <p
                      className="text-gray-700"
                      style={{ fontFamily: "adobe-caslon-pro, serif" }}
                    >
                      Chandigarh
                    </p>
                    <p
                      className="text-gray-700"
                      style={{ fontFamily: "adobe-caslon-pro, serif" }}
                    >
                      160020
                    </p>
                  </div>
                </div>
              </div>

              {/* Communications */}
              <div className="mb-16">
                <h2
                  className="text-2xl font-normal text-gray-900 mb-8 uppercase tracking-wider"
                  style={{
                    fontFamily: "adobe-caslon-pro, serif",
                    letterSpacing: "4px",
                  }}
                >
                  Communications
                </h2>

                {/* Phone */}
                <div className="flex gap-4 mb-6">
                  <Phone className="text-gray-900 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <a
                      href="tel:+918360184356"
                      className="text-gray-900 hover:text-gray-700 transition-colors"
                      style={{ fontFamily: "adobe-caslon-pro, serif" }}
                    >
                      +91 8360184356
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4 mb-8">
                  <Mail className="text-gray-900 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <a
                      href="mailto:guptagautam2015@gmail.com"
                      className="text-gray-900 hover:text-gray-700 transition-colors"
                      style={{ fontFamily: "adobe-caslon-pro, serif" }}
                    >
                      guptagautam2015@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Stay Connected */}
              <div>
                <h2
                  className="text-2xl font-normal text-gray-900 mb-8 uppercase tracking-wider"
                  style={{
                    fontFamily: "adobe-caslon-pro, serif",
                    letterSpacing: "4px",
                  }}
                >
                  Stay Connected
                </h2>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-gray-900 hover:text-gray-700 transition-colors"
                >
                  <Instagram size={24} />
                  <span
                    className="uppercase tracking-wider font-medium"
                    style={{
                      fontFamily: "adobe-caslon-pro, serif",
                      letterSpacing: "2px",
                    }}
                  >
                    Instagram
                  </span>
                </a>
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div>
              <div
                className="bg-gray-50 border border-gray-200 p-10 rounded-lg"
                style={{ backgroundColor: "#fafaf8" }}
              >
                <h2
                  className="text-2xl font-normal text-gray-900 mb-2 uppercase tracking-widest"
                  style={{
                    fontFamily: "adobe-caslon-pro, serif",
                    letterSpacing: "4px",
                  }}
                >
                  Send us a Query
                </h2>

                <p
                  className="text-gray-600 mb-8 text-sm"
                  style={{
                    fontFamily: "adobe-caslon-pro, serif",
                    lineHeight: "1.6",
                  }}
                >
                  Have a project in mind? Let us know about it.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-900 mb-2 uppercase tracking-wider"
                      style={{
                        fontFamily: "adobe-caslon-pro, serif",
                        letterSpacing: "2px",
                      }}
                    >
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                      className="w-full px-4 py-3 bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900 focus:bg-white transition-colors"
                      style={{ fontFamily: "adobe-caslon-pro, serif" }}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-900 mb-2 uppercase tracking-wider"
                      style={{
                        fontFamily: "adobe-caslon-pro, serif",
                        letterSpacing: "2px",
                      }}
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Your email"
                      required
                      className="w-full px-4 py-3 bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900 focus:bg-white transition-colors"
                      style={{ fontFamily: "adobe-caslon-pro, serif" }}
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-gray-900 mb-2 uppercase tracking-wider"
                      style={{
                        fontFamily: "adobe-caslon-pro, serif",
                        letterSpacing: "2px",
                      }}
                    >
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Your phone number"
                      className="w-full px-4 py-3 bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900 focus:bg-white transition-colors"
                      style={{ fontFamily: "adobe-caslon-pro, serif" }}
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-900 mb-2 uppercase tracking-wider"
                      style={{
                        fontFamily: "adobe-caslon-pro, serif",
                        letterSpacing: "2px",
                      }}
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project..."
                      rows={6}
                      required
                      className="w-full px-4 py-3 bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900 focus:bg-white transition-colors resize-none"
                      style={{ fontFamily: "adobe-caslon-pro, serif" }}
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full px-8 py-3 bg-gray-900 text-white uppercase tracking-wider hover:bg-gray-800 transition-colors font-medium rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                      style={{
                        fontFamily: "adobe-caslon-pro, serif",
                        letterSpacing: "3px",
                      }}
                    >
                      {loading ? "Sending..." : submitted ? "Sent!" : "Send Query"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
