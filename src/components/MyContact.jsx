import { Fragment, useRef, useEffect } from "react";
import { FaPhoneAlt, FaPaperPlane } from "react-icons/fa";
import { MdOutlineAlternateEmail, MdLocationPin } from "react-icons/md";
import { CgWebsite } from "react-icons/cg";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useTheme } from "./Contexpage/ThemeCreate";

// EMAILJS
import emailjs from "@emailjs/browser";

const MyContact = () => {
  const form = useRef();

  const { theme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    AOS.init({
      offset: 120,
      duration: 800,
      easing: "ease-in-out",
      once: true,
    });
  }, []);

  // EMAIL SEND FUNCTION
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        toast.success("Message sent successfully!", {
          position: "top-center",
          autoClose: 3000,
        });

        form.current.reset();
      })
      .catch((error) => {
        console.log(error);
        toast.error("Email send failed!");
      });
  };

  const contactInfo = [
    {
      icon: <MdLocationPin className="text-3xl text-[#38bdf8]" />,
      text: "Bahawalpur, Punjab, Pakistan",
      link: "#",
    },
    {
      icon: <MdOutlineAlternateEmail className="text-3xl text-[#38bdf8]" />,
      text: "abdualsamad956@gmail.com",
      link: "mailto:abdualsamad956@gmail.com",
    },
    {
      icon: <FaPhoneAlt className="text-3xl text-[#38bdf8]" />,
      text: "+92 328-1559380",
      link: "tel:+923281559380",
    },
    {
      icon: <CgWebsite className="text-3xl text-[#38bdf8]" />,
      text: "https://abdul-samad-sigma.vercel.app/",
      link: "https://abdul-samad-sigma.vercel.app/",
    },
  ];

  return (
    <Fragment>
      <section
        id="contact"
        className={`relative py-24 px-6 min-h-screen overflow-hidden ${
          isDark ? "bg-gray-900" : "bg-gray-100"
        }`}
      >
        <div className="max-w-7xl mx-auto">

          {/* Heading */}
          <div className="text-center mb-16">
            <h1 className={`text-4xl md:text-5xl font-bold mb-4 ${
              isDark ? "text-white" : "text-gray-900"
            }`}>
              Get In <span className="text-[#38bdf8]">Touch</span>
            </h1>

            <p className={isDark ? "text-gray-400" : "text-gray-600"}>
              Have a project in mind or want to discuss opportunities?
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-12">

            {/* FORM */}
            <div className={`w-full lg:w-1/2 p-10 rounded-2xl shadow-2xl ${
              isDark ? "bg-gray-800" : "bg-white"
            }`}>

              <h2 className={`text-2xl font-semibold mb-8 ${
                isDark ? "text-white" : "text-gray-900"
              }`}>
                Send me a message
              </h2>

              <form ref={form} onSubmit={sendEmail} className="space-y-6">

                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  className="w-full px-4 py-3 border rounded-lg bg-gray-100 text-gray-900"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  required
                  className="w-full px-4 py-3 border rounded-lg bg-gray-100 text-gray-900"
                />

                <input
                  type="tel"
                  name="from_phone"
                  placeholder="Phone Number"
                  required
                  className="w-full px-4 py-3 border rounded-lg bg-gray-100 text-gray-900"
                />

                <textarea
                  name="message"
                  rows="5"
                  placeholder="Your Message"
                  required
                  className="w-full px-4 py-3 border rounded-lg bg-gray-100 text-gray-900"
                ></textarea>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#38bdf8] to-[#0ea5e9] text-white font-semibold py-3 px-6 rounded-lg flex items-center justify-center gap-2"
                >
                  Send Message <FaPaperPlane />
                </button>

              </form>
            </div>

            {/* CONTACT INFO */}
            <div className={`w-full lg:w-1/2 p-10 rounded-2xl shadow-2xl ${
              isDark ? "bg-gray-800" : "bg-white"
            }`}>

              <h2 className={`text-2xl font-semibold mb-8 ${
                isDark ? "text-white" : "text-gray-900"
              }`}>
                Contact Information
              </h2>

              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-4 bg-gray-100 rounded-lg text-gray-900 min-w-0"
                  >
                    <div className="shrink-0">{item.icon}</div>
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-900 break-all"
                    >
                      {item.text}
                    </a>
                  </div>
                ))}
              </div>

            </div>

          </div>
        </div>
      </section>

      <ToastContainer />
    </Fragment>
  );
};

export default MyContact;