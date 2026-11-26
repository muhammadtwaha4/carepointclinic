
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  HeartPulse,
  Clock,
  ShieldCheck,
  Stethoscope,
  Activity,
  Phone,
  Ambulance,
  ClipboardCheck,
  CheckCircle2,
  UserRound,
  Thermometer,
  Droplets,
  AlertCircle,
  CalendarDays,
  Hospital,
  Siren,
} from "lucide-react";

const EmergencyCare = () => {
  const emergencyServices = [
    {
      icon: HeartPulse,
      title: "Urgent Medical Assessment",
      description:
        "Initial assessment of urgent health concerns to help determine the appropriate next steps.",
    },
    {
      icon: Activity,
      title: "Vital Signs Monitoring",
      description:
        "Checking important health indicators such as pulse, blood pressure, temperature and breathing.",
    },
    {
      icon: Stethoscope,
      title: "Medical Evaluation",
      description:
        "Professional evaluation of symptoms and health concerns by qualified healthcare staff.",
    },
    {
      icon: Thermometer,
      title: "Fever & Infection Concerns",
      description:
        "Assessment of fever and possible infection-related symptoms with appropriate medical guidance.",
    },
    {
      icon: Droplets,
      title: "Minor Injury Assessment",
      description:
        "Evaluation of minor injuries to help determine suitable care and whether further treatment is needed.",
    },
    {
      icon: ClipboardCheck,
      title: "Follow-up Guidance",
      description:
        "Guidance about follow-up care, further investigations and appropriate medical referrals.",
    },
  ];

  const warningSigns = [
    "Severe chest pain or pressure",
    "Difficulty breathing",
    "Sudden weakness or difficulty speaking",
    "Severe bleeding",
    "Loss of consciousness",
    "Serious injuries or major accidents",
  ];

  const steps = [
    {
      number: "01",
      title: "Contact Emergency Help",
      description:
        "For life-threatening symptoms, contact your local emergency service immediately.",
    },
    {
      number: "02",
      title: "Get Medical Assessment",
      description:
        "Seek urgent medical evaluation from an appropriate healthcare facility.",
    },
    {
      number: "03",
      title: "Follow Medical Advice",
      description:
        "Follow the instructions given by qualified healthcare professionals.",
    },
    {
      number: "04",
      title: "Continue Your Care",
      description:
        "Follow recommended treatment plans and attend any necessary follow-up appointments.",
    },
  ];

  return (
    <main className="overflow-hidden bg-white">

      {/* HERO SECTION */}
      <section className="relative bg-[#EAF5F2]">
        <div className="absolute -top-28 right-0 h-80 w-80 rounded-full bg-[#83CBB5]/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#167C68]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:py-24 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-28">

          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#167C68]/15 bg-white/70 px-4 py-2 text-sm font-semibold text-[#167C68]">
              <HeartPulse size={17} />
              Emergency Care & Medical Support
            </div>

            <h1 className="max-w-2xl text-4xl leading-tight font-bold text-[#172B3A] sm:text-5xl lg:text-6xl">
              When Every
              <span className="block text-[#167C68]">
                Moment Matters.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
              Your health and safety matter. Learn about urgent medical
              assessment, emergency warning signs and the importance of
              getting the right medical attention at the right time.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#167C68] px-7 py-4 font-semibold text-white transition hover:bg-[#105D4E]"
              >
                Contact Our Team
                <ArrowRight size={19} />
              </Link>

              <a
                href="tel:1122"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-[#167C68]/30 px-7 py-4 font-semibold text-[#167C68] transition hover:bg-[#167C68] hover:text-white"
              >
                <Phone size={18} />
                Emergency Helpline
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-7 gap-y-4 text-sm font-medium text-gray-600">
              <div className="flex items-center gap-2">
                <ShieldCheck size={19} className="text-[#167C68]" />
                Patient Safety
              </div>

              <div className="flex items-center gap-2">
                <Clock size={19} className="text-[#167C68]" />
                Timely Attention
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-4 rounded-[2rem] bg-[#167C68]/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white bg-white p-3 shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1200&q=85"
                alt="Healthcare professional providing medical support"
                className="h-[340px] w-full rounded-[1.5rem] object-cover sm:h-[440px]"
              />

              <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/60 bg-white/95 p-5 shadow-xl backdrop-blur">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF5F2] text-[#167C68]">
                    <HeartPulse size={26} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#172B3A]">
                      Your Health Comes First
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Make timely medical decisions
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-5 py-20 sm:px-8 md:py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85"
              alt="Doctor discussing medical care"
              className="h-[330px] w-full rounded-[2rem] object-cover sm:h-[440px]"
            />

            <div className="absolute -bottom-6 -right-3 rounded-2xl bg-[#167C68] p-5 text-white shadow-xl sm:-right-6 sm:p-7">
              <ShieldCheck size={30} />
              <p className="mt-3 font-semibold">Patient First</p>
              <p className="mt-1 text-sm text-green-100">
                Safety and care
              </p>
            </div>
          </div>

          <div className="pt-5 lg:pt-0">
            <span className="font-semibold tracking-widest text-[#167C68] uppercase">
              Emergency Medical Support
            </span>

            <h2 className="mt-4 text-3xl leading-tight font-bold text-[#172B3A] sm:text-4xl">
              Getting the Right Care at the Right Time
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Medical emergencies can happen unexpectedly. Recognizing
              warning signs and seeking professional medical attention
              quickly can make an important difference.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              Emergency care focuses on assessing urgent health concerns,
              identifying immediate risks and helping patients receive
              appropriate medical attention.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Recognize serious warning signs",
                "Seek professional medical attention",
                "Follow appropriate medical guidance",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2
                    size={21}
                    className="shrink-0 text-[#167C68]"
                  />
                  <span className="font-medium text-[#172B3A]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Link
              to="/about"
              className="mt-9 inline-flex items-center gap-2 font-semibold text-[#167C68] transition hover:gap-4"
            >
              About CarePoint <ArrowRight size={19} />
            </Link>
          </div>

        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-[#F3F9F7] px-5 py-20 sm:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-2xl text-center">
            <span className="font-semibold tracking-widest text-[#167C68] uppercase">
              Emergency Medical Support
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#172B3A] sm:text-4xl">
              Medical Care & Assessment
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Explore common areas of urgent medical assessment and support.
              Available services depend on the clinic's actual facilities.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {emergencyServices.map((service, index) => {
              const Icon = service.icon;

              return (
                <div
                  key={index}
                  className="group rounded-3xl border border-[#DDECE7] bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-[#167C68]/30 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF5F2] text-[#167C68] transition group-hover:bg-[#167C68] group-hover:text-white">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-[#172B3A]">
                    {service.title}
                  </h3>

                  <p className="mt-3 leading-7 text-gray-600">
                    {service.description}
                  </p>

                  <Link
                    to="/contact"
                    className="mt-6 inline-flex items-center gap-2 font-semibold text-[#167C68] transition group-hover:gap-4"
                  >
                    Contact Us <ArrowRight size={17} />
                  </Link>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* WARNING SIGNS */}
      <section className="px-5 py-20 sm:px-8 md:py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">

          <div>
            <span className="font-semibold tracking-widest text-[#167C68] uppercase">
              Important Health Information
            </span>

            <h2 className="mt-4 text-3xl leading-tight font-bold text-[#172B3A] sm:text-4xl">
              Know the Signs of a Medical Emergency
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Some symptoms require immediate medical attention. Do not
              delay seeking help if you or someone around you experiences
              any of these warning signs.
            </p>

            <div className="mt-8 space-y-4">
              {warningSigns.map((sign, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm"
                >
                  <AlertCircle
                    size={21}
                    className="shrink-0 text-[#167C68]"
                  />
                  <span className="font-medium text-[#172B3A]">
                    {sign}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[2rem] bg-[#172B3A] p-7 text-white shadow-xl sm:p-10">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-[#65C8B0]">
                <Siren size={34} />
              </div>

              <h3 className="mt-7 text-2xl font-bold sm:text-3xl">
                In a Life-Threatening Emergency?
              </h3>

              <p className="mt-5 leading-8 text-gray-300">
                Do not wait for a clinic appointment. Contact emergency
                services or go to the nearest emergency department
                immediately.
              </p>

              <div className="mt-8 rounded-2xl border border-white/10 bg-white/10 p-6">
                <p className="text-sm font-medium text-gray-300">
                  Rescue Service – Pakistan
                </p>
                <a
                  href="tel:1122"
                  className="mt-2 inline-flex items-center gap-3 text-4xl font-bold text-[#65C8B0] transition hover:text-white"
                >
                  1122 <Phone size={27} />
                </a>
                <p className="mt-2 text-sm leading-6 text-gray-300">
                  Call 1122 for emergency rescue assistance in areas served
                  by Rescue 1122.
                </p>
              </div>

              <p className="mt-6 text-sm leading-6 text-gray-400">
                CarePoint Clinic's contact form is not an emergency
                response service.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-[#F3F9F7] px-5 py-20 sm:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-2xl text-center">
            <span className="font-semibold tracking-widest text-[#167C68] uppercase">
              What To Do
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#172B3A] sm:text-4xl">
              Steps Towards Getting Medical Help
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Understanding the next steps can help you respond more
              confidently when urgent medical attention is needed.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div
                key={index}
                className="rounded-3xl border border-[#DDECE7] bg-white p-7 transition hover:-translate-y-2 hover:shadow-lg"
              >
                <span className="text-4xl font-bold text-[#167C68]/20">
                  {step.number}
                </span>

                <div className="mt-5 h-1 w-12 rounded-full bg-[#167C68]" />

                <h3 className="mt-5 text-xl font-bold text-[#172B3A]">
                  {step.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 py-20 sm:px-8 md:py-24 lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#167C68] px-7 py-14 text-center text-white sm:px-12 sm:py-16">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#172B3A]/20 blur-2xl" />

          <div className="relative mx-auto max-w-2xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
              <Hospital size={32} />
            </div>

            <h2 className="mt-7 text-3xl leading-tight font-bold sm:text-4xl">
              Your Health Deserves Attention
            </h2>

            <p className="mt-5 leading-8 text-green-100">
              Have questions about our medical services? Get in touch with
              our team to learn more about available healthcare support.
            </p>

            <Link
              to="/contact"
              className="mt-9 inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 font-bold text-[#167C68] transition hover:bg-[#172B3A] hover:text-white"
            >
              Contact CarePoint <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
};

export default EmergencyCare;
