
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  HeartPulse,
  CalendarDays,
  // Facebook,
  // Instagram,
  LoaderCircle,
} from "lucide-react";

const ContactUs = () => {
  const formRef = useRef();

  const [status, setStatus] = useState("idle");

  const contactDetails = [
    {
      icon: Phone,
      title: "Call Us",
      value: "+92 300 1234567",
      link: "tel:+923001234567",
      description: "Speak with our team",
    },
    {
      icon: Mail,
      title: "Email Us",
      value: "info@carepointclinic.com",
      link: "mailto:info@carepointclinic.com",
      description: "Send us your questions",
    },
    {
      icon: MapPin,
      title: "Visit Our Clinic",
      value: "Your Clinic Address",
      link: "https://maps.google.com",
      description: "We would love to welcome you",
    },
    {
      icon: Clock,
      title: "Opening Hours",
      value: "Mon - Sat",
      link: null,
      description: "Contact us for exact timings",
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    setStatus("loading");

    emailjs
      .sendForm(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        formRef.current,
        {
          publicKey: "YOUR_PUBLIC_KEY",
        }
      )
      .then(() => {
        setStatus("success");
        formRef.current.reset();
      })
      .catch((error) => {
        console.error("EmailJS Error:", error);
        setStatus("error");
      });
  };

  return (
    <main className="overflow-hidden bg-white">

      {/* HERO SECTION */}
      <section className="relative bg-[#172B3A] text-white">
        <div className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-[#1675C5]/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#43A5F5]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:py-24 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-28">

          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-blue-200">
              <MessageCircle size={17} />
              Get In Touch
            </div>

            <h1 className="max-w-2xl text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
              We're Here
              <span className="block text-[#65B8FF]">
                To Help You.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-gray-300 sm:text-lg">
              Have a question, need medical guidance, or want to book an
              appointment? Our team is ready to hear from you and help
              you take the next step.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact-form"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#1675C5] px-7 py-4 font-semibold text-white transition hover:bg-[#258CE0]"
              >
                Send a Message
                <ArrowRight size={19} />
              </a>

              <a
                href="https://wa.me/923001234567"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-[#172B3A]"
              >
                <MessageCircle size={19} />
                WhatsApp Us
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-4 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-[#65B8FF]" />
                Friendly Support
              </div>
              <div className="flex items-center gap-2">
                <HeartPulse size={18} className="text-[#65B8FF]" />
                Patient Focused
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-4 rounded-[2rem] bg-[#1675C5]/20 blur-2xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 p-3 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85"
                alt="Healthcare professional talking with a patient"
                className="h-[340px] w-full rounded-[1.5rem] object-cover sm:h-[440px]"
              />

              <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/20 bg-white/95 p-5 text-[#172B3A] shadow-xl backdrop-blur">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF5FF] text-[#1675C5]">
                    <CalendarDays size={25} />
                  </div>
                  <div>
                    <h3 className="font-bold">
                      Let's Connect
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Your health matters to us
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="px-5 py-20 sm:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-2xl text-center">
            <span className="font-semibold tracking-widest text-[#1675C5] uppercase">
              Contact Information
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#172B3A] sm:text-4xl">
              We'd Love to Hear From You
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Choose the easiest way to connect with our team.
              We're happy to answer your questions.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {contactDetails.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="rounded-3xl border border-gray-100 bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF5FF] text-[#1675C5]">
                    <Icon size={26} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-[#172B3A]">
                    {item.title}
                  </h3>

                  {item.link ? (
                    <a
                      href={item.link}
                      target={item.link.startsWith("https") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="mt-3 block break-words font-semibold text-[#1675C5] hover:underline"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-3 font-semibold text-[#1675C5]">
                      {item.value}
                    </p>
                  )}

                  <p className="mt-2 text-sm text-gray-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* CONTACT FORM */}
      <section
        id="contact-form"
        className="bg-[#F2F8FD] px-5 py-20 sm:px-8 md:py-24 lg:px-10"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

          {/* LEFT CONTENT */}
          <div>
            <span className="font-semibold tracking-widest text-[#1675C5] uppercase">
              Send Us a Message
            </span>

            <h2 className="mt-4 text-3xl leading-tight font-bold text-[#172B3A] sm:text-4xl">
              Let's Start a Conversation
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Fill out the form with your details and message. Our team
              can get back to you using the contact information you provide.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#1675C5] shadow-sm">
                  <Mail size={23} />
                </div>
                <div>
                  <h3 className="font-bold text-[#172B3A]">
                    Email Communication
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    Send your questions directly through our email form.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#1675C5] shadow-sm">
                  <MessageCircle size={23} />
                </div>
                <div>
                  <h3 className="font-bold text-[#172B3A]">
                    WhatsApp Support
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    Prefer chatting? Reach out through WhatsApp.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#1675C5] shadow-sm">
                  <CalendarDays size={23} />
                </div>
                <div>
                  <h3 className="font-bold text-[#172B3A]">
                    Appointment Questions
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    Ask our team about appointment arrangements.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 rounded-2xl bg-[#172B3A] p-7 text-white">
              <h3 className="text-xl font-bold">
                Need Immediate Medical Help?
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-300">
                This form is not monitored for emergencies. For a
                life-threatening emergency, contact your local emergency
                service immediately.
              </p>
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-xl sm:p-9 lg:p-10">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-[#172B3A]">
                Send a Message
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Complete the form below and we'll receive your message.
              </p>
            </div>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#172B3A]">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="user_name"
                    placeholder="Enter your name"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-[#FAFCFE] px-4 py-4 text-sm text-[#172B3A] outline-none transition placeholder:text-gray-400 focus:border-[#1675C5] focus:ring-4 focus:ring-[#1675C5]/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#172B3A]">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="user_email"
                    placeholder="Enter your email"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-[#FAFCFE] px-4 py-4 text-sm text-[#172B3A] outline-none transition placeholder:text-gray-400 focus:border-[#1675C5] focus:ring-4 focus:ring-[#1675C5]/10"
                  />
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#172B3A]">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="user_phone"
                    placeholder="Enter your phone number"
                    className="w-full rounded-xl border border-gray-200 bg-[#FAFCFE] px-4 py-4 text-sm text-[#172B3A] outline-none transition placeholder:text-gray-400 focus:border-[#1675C5] focus:ring-4 focus:ring-[#1675C5]/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#172B3A]">
                    Subject *
                  </label>
                  <select
                    name="subject"
                    required
                    defaultValue=""
                    className="w-full rounded-xl border border-gray-200 bg-[#FAFCFE] px-4 py-4 text-sm text-[#172B3A] outline-none transition focus:border-[#1675C5] focus:ring-4 focus:ring-[#1675C5]/10"
                  >
                    <option value="" disabled>
                      Select a subject
                    </option>
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Appointment">Appointment</option>
                    <option value="Our Services">Our Services</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#172B3A]">
                  Your Message *
                </label>
                <textarea
                  name="message"
                  rows="6"
                  placeholder="Write your message here..."
                  required
                  className="w-full resize-none rounded-xl border border-gray-200 bg-[#FAFCFE] px-4 py-4 text-sm text-[#172B3A] outline-none transition placeholder:text-gray-400 focus:border-[#1675C5] focus:ring-4 focus:ring-[#1675C5]/10"
                />
              </div>

              {status === "success" && (
                <div className="flex items-center gap-3 rounded-xl bg-green-50 p-4 text-sm font-medium text-green-700">
                  <CheckCircle2 size={21} />
                  Your message has been sent successfully!
                </div>
              )}

              {status === "error" && (
                <div className="rounded-xl bg-red-50 p-4 text-sm font-medium text-red-700">
                  Something went wrong. Please try again.
                </div>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="flex w-full items-center justify-center gap-3 rounded-full bg-[#1675C5] px-7 py-4 font-semibold text-white transition hover:bg-[#125F9E] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "loading" ? (
                  <>
                    <LoaderCircle size={20} className="animate-spin" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    Send Message <Send size={19} />
                  </>
                )}
              </button>

              <p className="text-center text-xs leading-5 text-gray-400">
                Please do not include sensitive medical information in this
                general contact form.
              </p>
            </form>
          </div>

        </div>
      </section>

      {/* MAP SECTION */}
      <section className="px-5 py-20 sm:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 text-center">
            <span className="font-semibold tracking-widest text-[#1675C5] uppercase">
              Find Us
            </span>
            <h2 className="mt-4 text-3xl font-bold text-[#172B3A] sm:text-4xl">
              Visit CarePoint Clinic
            </h2>
            <p className="mt-4 text-gray-600">
              Find our clinic location and plan your visit.
            </p>
          </div>

          <div className="flex h-[350px] items-center justify-center overflow-hidden rounded-[2rem] border border-gray-200 bg-[#EAF5FF] sm:h-[430px]">
            <div className="text-center">
              <MapPin size={42} className="mx-auto text-[#1675C5]" />
              <h3 className="mt-4 text-xl font-bold text-[#172B3A]">
                Your Clinic Location
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Add your clinic's Google Maps embed here.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 pb-20 sm:px-8 md:pb-24 lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#172B3A] px-7 py-14 text-center text-white sm:px-12 sm:py-16">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#1675C5]/20 blur-2xl" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#43A5F5]/10 blur-2xl" />

          <div className="relative mx-auto max-w-2xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">
              <HeartPulse size={32} className="text-[#65B8FF]" />
            </div>

            <h2 className="mt-7 text-3xl leading-tight font-bold sm:text-4xl">
              We're Just a Message Away
            </h2>

            <p className="mt-5 leading-8 text-gray-300">
              Your questions matter. Let us help you find the information
              and healthcare support you need.
            </p>

            <a
              href="#contact-form"
              className="mt-9 inline-flex items-center justify-center gap-3 rounded-full bg-[#1675C5] px-8 py-4 font-bold text-white transition hover:bg-white hover:text-[#172B3A]"
            >
              Send Us a Message <ArrowRight size={19} />
            </a>
          </div>
        </div>
      </section>

    </main>
  );
};

export default ContactUs;
