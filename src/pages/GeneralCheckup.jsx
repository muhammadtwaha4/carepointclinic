
import React from "react";
import { Link } from "react-router-dom";
import {
  HeartPulse,
  Stethoscope,
  Activity,
  ShieldCheck,
  ClipboardCheck,
  Thermometer,
  Droplets,
  Heart,
  UserRound,
  CheckCircle2,
  ArrowRight,
  CalendarDays,
  Clock,
  Microscope,
  ScanHeart,
  FileText,
  Sparkles,
} from "lucide-react";

const GeneralCheckup = () => {
  const examinations = [
    {
      icon: HeartPulse,
      title: "Heart Health",
      description: "Basic heart health assessment and blood pressure monitoring.",
    },
    {
      icon: Activity,
      title: "Physical Examination",
      description: "General assessment of your overall physical condition.",
    },
    {
      icon: Thermometer,
      title: "Vital Signs",
      description: "Checking temperature, pulse and other essential vital signs.",
    },
    {
      icon: Droplets,
      title: "Blood Tests",
      description: "Recommended laboratory tests based on individual health needs.",
    },
    {
      icon: Stethoscope,
      title: "Medical Consultation",
      description: "Discussing symptoms, medical history and health concerns.",
    },
    {
      icon: ClipboardCheck,
      title: "Health Assessment",
      description: "Reviewing health information and identifying possible concerns.",
    },
  ];

  const benefits = [
    "Identify potential health concerns early",
    "Monitor existing health conditions",
    "Understand your overall health status",
    "Receive personalized medical guidance",
    "Build healthier everyday habits",
  ];

  const steps = [
    {
      number: "01",
      title: "Book Your Visit",
      description: "Schedule a convenient appointment with our clinic.",
    },
    {
      number: "02",
      title: "Initial Assessment",
      description: "Share your medical history and discuss your concerns.",
    },
    {
      number: "03",
      title: "Medical Examination",
      description: "Our medical professional performs the required examination.",
    },
    {
      number: "04",
      title: "Medical Guidance",
      description: "Receive guidance and recommendations based on your assessment.",
    },
  ];

  return (
    <main className="overflow-hidden bg-white text-[#172B3A]">

      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-[#FFFFFF]">

        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#EAF5FF] blur-3xl opacity-70" />

        <div className="relative mx-auto grid max-w-[1350px] items-center gap-14 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:px-14 lg:py-28">

          <div>

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-[#F2F8FD] px-4 py-2 text-sm font-semibold text-[#1675C5]">
              <Stethoscope size={17} />
              General Healthcare Services
            </div>

            <h1 className="text-5xl font-bold leading-[1.15] tracking-tight sm:text-6xl">
              Your Health,
              <span className="block text-[#1675C5]">
                Our Priority.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-gray-500 sm:text-lg">
              Take a proactive approach to your well-being with
              regular health checkups. Understand your body,
              monitor your health and get the medical guidance
              you need.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-[#1675C5] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-[#105D9D]"
              >
                Book A Checkup
                <ArrowRight size={18} />
              </Link>

              <a
                href="#checkup-details"
                className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-7 py-4 text-sm font-semibold text-[#172B3A] transition hover:border-[#1675C5] hover:text-[#1675C5]"
              >
                Learn More
              </a>

            </div>

            <div className="mt-12 flex flex-wrap gap-7 border-t border-gray-100 pt-8">

              <div className="flex items-center gap-3">
                <ShieldCheck size={25} className="text-[#1675C5]" />
                <div>
                  <p className="text-sm font-bold">Preventive Care</p>
                  <p className="mt-1 text-xs text-gray-400">Stay informed</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <HeartPulse size={25} className="text-[#1675C5]" />
                <div>
                  <p className="text-sm font-bold">Health Focused</p>
                  <p className="mt-1 text-xs text-gray-400">Care that matters</p>
                </div>
              </div>

            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[530px]">

            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-[#DCEEFF]" />

            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85"
              alt="Doctor providing a general health consultation"
              className="relative z-10 h-[360px] w-full rounded-[30px] object-cover shadow-2xl sm:h-[460px]"
            />

            <div className="absolute -bottom-7 -left-4 z-20 flex items-center gap-4 rounded-2xl bg-white p-5 shadow-xl sm:-left-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#EAF5FF] text-[#1675C5]">
                <HeartPulse size={29} />
              </div>

              <div>
                <h3 className="font-bold">Start With Prevention</h3>
                <p className="mt-1 text-xs text-gray-500">
                  Make your health a priority
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* ================= INTRODUCTION ================= */}
      <section id="checkup-details" className="bg-[#F2F8FD] py-24">

        <div className="mx-auto grid max-w-[1250px] items-center gap-14 px-6 sm:px-10 lg:grid-cols-2 lg:px-12">

          <div className="relative">

            <img
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1000&q=85"
              alt="Doctor during a patient consultation"
              className="h-[350px] w-full rounded-[28px] object-cover sm:h-[440px]"
            />

            <div className="absolute -bottom-6 -right-3 rounded-2xl bg-[#1675C5] p-6 text-white shadow-xl sm:-right-7">
              <HeartPulse size={30} />
              <h3 className="mt-3 text-lg font-bold">Know Your Health</h3>
              <p className="mt-1 text-xs text-blue-100">
                Take a proactive approach
              </p>
            </div>

          </div>

          <div>

            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#1675C5]">
              <Sparkles size={16} />
              About General Checkups
            </div>

            <h2 className="text-4xl font-bold leading-tight sm:text-5xl">
              Small Steps Today,
              <span className="block text-[#1675C5]">
                Better Health Tomorrow.
              </span>
            </h2>

            <p className="mt-7 leading-8 text-gray-500">
              A general health checkup is an opportunity to understand
              your current health, discuss concerns and identify
              potential risk factors.
            </p>

            <p className="mt-5 leading-8 text-gray-500">
              During your visit, a healthcare professional may review
              your medical history, check vital signs and recommend
              examinations or tests according to your individual needs.
            </p>

            <div className="mt-8 space-y-4">

              {[
                "Personalized health assessment",
                "Review of medical history",
                "Professional medical guidance",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 size={19} className="shrink-0 text-[#1675C5]" />
                  <p className="text-sm font-medium text-gray-600">{item}</p>
                </div>
              ))}

            </div>

          </div>

        </div>
      </section>


      {/* ================= EXAMINATIONS ================= */}
      <section className="mx-auto max-w-[1250px] px-6 py-24 sm:px-10 lg:px-12">

        <div className="mx-auto mb-14 max-w-2xl text-center">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#EAF5FF] px-4 py-2 text-sm font-semibold text-[#1675C5]">
            <ClipboardCheck size={17} />
            What We Examine
          </div>

          <h2 className="text-4xl font-bold sm:text-5xl">
            A Closer Look At
            <span className="text-[#1675C5]"> Your Health.</span>
          </h2>

          <p className="mt-5 leading-7 text-gray-500">
            Your checkup may include different assessments depending
            on your age, medical history and healthcare needs.
          </p>

        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {examinations.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="group rounded-2xl border border-gray-100 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-[#B9DEFA] hover:shadow-xl"
              >

                <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF5FF] text-[#1675C5] transition group-hover:bg-[#1675C5] group-hover:text-white">
                  <Icon size={29} />
                </div>

                <h3 className="text-xl font-bold">{item.title}</h3>

                <p className="mt-4 text-sm leading-7 text-gray-500">
                  {item.description}
                </p>

                <div className="mt-7 h-1 w-10 rounded-full bg-[#1675C5] transition-all group-hover:w-20" />

              </div>
            );
          })}

        </div>
      </section>


      {/* ================= BENEFITS ================= */}
      <section className="bg-[#172B3A] py-24 text-white">

        <div className="mx-auto grid max-w-[1250px] items-center gap-14 px-6 sm:px-10 lg:grid-cols-2 lg:px-12">

          <div>

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm font-semibold text-[#65B8FF]">
              <Heart size={16} />
              Why Regular Checkups Matter
            </div>

            <h2 className="text-4xl font-bold leading-tight sm:text-5xl">
              Prevention Is
              <span className="block text-[#43A5F5]">
                Better Than Cure.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-gray-400">
              Regular checkups can help you stay informed about your
              health and support early identification of certain
              medical concerns.
            </p>

            <div className="mt-9 space-y-5">

              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1675C5]/20 text-[#65B8FF]">
                    <CheckCircle2 size={18} />
                  </div>

                  <p className="text-sm text-gray-300">{benefit}</p>
                </div>
              ))}

            </div>

            <Link
              to="/contact"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#1675C5] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#2588D5]"
            >
              Schedule Your Checkup
              <ArrowRight size={18} />
            </Link>

          </div>

          <div className="relative">

            <img
              src="https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1000&q=85"
              alt="Healthcare professional discussing patient wellness"
              className="h-[370px] w-full rounded-[28px] object-cover shadow-2xl sm:h-[470px]"
            />

            <div className="absolute -bottom-6 -left-3 rounded-2xl bg-white p-5 text-[#172B3A] shadow-xl sm:-left-7">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF5FF] text-[#1675C5]">
                  <ShieldCheck size={26} />
                </div>
                <div>
                  <h3 className="font-bold">Stay Informed</h3>
                  <p className="mt-1 text-xs text-gray-500">
                    Make informed health decisions
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* ================= CHECKUP PROCESS ================= */}
      <section className="mx-auto max-w-[1250px] px-6 py-24 sm:px-10 lg:px-12">

        <div className="mx-auto mb-16 max-w-2xl text-center">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#EAF5FF] px-4 py-2 text-sm font-semibold text-[#1675C5]">
            <ClipboardCheck size={17} />
            How It Works
          </div>

          <h2 className="text-4xl font-bold sm:text-5xl">
            Your Checkup,
            <span className="text-[#1675C5]"> Step By Step.</span>
          </h2>

          <p className="mt-5 leading-7 text-gray-500">
            We aim to make your visit simple, comfortable and
            straightforward.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-4">

          {steps.map((step, index) => (
            <div key={index} className="relative">

              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1675C5] text-xl font-bold text-white shadow-lg shadow-blue-200">
                {step.number}
              </div>

              <h3 className="text-lg font-bold">{step.title}</h3>

              <p className="mt-3 text-sm leading-7 text-gray-500">
                {step.description}
              </p>

              {index !== steps.length - 1 && (
                <div className="absolute left-[85px] top-8 hidden h-px w-[calc(100%-70px)] border-t-2 border-dashed border-blue-200 md:block" />
              )}

            </div>
          ))}

        </div>
      </section>


      {/* ================= CTA ================= */}
      <section className="px-6 pb-24 sm:px-10 lg:px-12">

        <div className="relative mx-auto max-w-[1250px] overflow-hidden rounded-[30px] bg-[#EAF5FF] px-7 py-16 text-center sm:px-14">

          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border-[45px] border-[#1675C5]/10" />

          <div className="relative z-10 mx-auto max-w-2xl">

            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#1675C5] shadow-sm">
              <CalendarDays size={30} />
            </div>

            <h2 className="text-3xl font-bold sm:text-5xl">
              Make Your Health A Priority.
            </h2>

            <p className="mt-6 leading-8 text-gray-500">
              Take the first step towards better health.
              Contact CarePoint Clinic to discuss your checkup needs.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">

              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-[#1675C5] px-8 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#105D9D]"
              >
                Book Appointment
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/services"
                className="inline-flex items-center gap-3 rounded-full border border-[#1675C5] px-8 py-4 text-sm font-semibold text-[#1675C5] transition hover:bg-white"
              >
                All Services
              </Link>

            </div>

          </div>
        </div>
      </section>

    </main>
  );
};

export default GeneralCheckup;
