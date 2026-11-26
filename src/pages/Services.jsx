
import React from "react";
import { Link } from "react-router-dom";
import {
  Stethoscope,
  FlaskConical,
  Ambulance,
  HeartPulse,
  Activity,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Clock,
  Microscope,
  UserRound,
  CalendarDays,
  Heart,
  Sparkles,
  PhoneCall,
  ClipboardCheck,
  Scan,
  Syringe,
} from "lucide-react";

const Services = () => {
  const services = [
    {
      number: "01",
      icon: Stethoscope,
      title: "General Checkup",
      description:
        "Comprehensive health examinations to monitor your overall health, identify potential concerns and support preventive care.",
      features: [
        "Routine physical examinations",
        "Blood pressure monitoring",
        "Preventive health consultations",
        "General health assessments",
      ],
      link: "/services/general-checkup",
      tag: "Preventive Care",
    },
    {
      number: "02",
      icon: FlaskConical,
      title: "Laboratory & Diagnostics",
      description:
        "Reliable laboratory testing and diagnostic services to help medical professionals make informed healthcare decisions.",
      features: [
        "Blood and urine testing",
        "Routine laboratory investigations",
        "Diagnostic testing",
        "Medical test reporting",
      ],
      link: "/services/laboratory-diagnostics",
      tag: "Accurate Testing",
    },
    {
      number: "03",
      icon: Ambulance,
      title: "Emergency Care",
      description:
        "Prompt medical attention for urgent health concerns with a focus on timely assessment and patient safety.",
      features: [
        "Initial emergency assessment",
        "Urgent medical attention",
        "Basic emergency support",
        "Patient stabilization",
      ],
      link: "/services/emergency-care",
      tag: "Urgent Assistance",
    },
  ];

  const additionalServices = [
    {
      icon: HeartPulse,
      title: "Health Monitoring",
      description:
        "Regular monitoring to help patients understand and manage their health.",
    },
    {
      icon: Scan,
      title: "Diagnostic Support",
      description:
        "Diagnostic services to support appropriate medical evaluations.",
    },
    {
      icon: Syringe,
      title: "Preventive Healthcare",
      description:
        "Preventive health guidance and services to support healthier living.",
    },
    {
      icon: ClipboardCheck,
      title: "Medical Consultation",
      description:
        "Professional medical guidance based on individual healthcare needs.",
    },
  ];

  const reasons = [
    {
      icon: UserRound,
      title: "Experienced Professionals",
      description:
        "Dedicated medical professionals focused on patient well-being.",
    },
    {
      icon: ShieldCheck,
      title: "Patient Safety",
      description:
        "A commitment to safe, responsible and quality healthcare practices.",
    },
    {
      icon: Clock,
      title: "Convenient Care",
      description:
        "An organized approach to appointments and patient services.",
    },
  ];

  return (
    <main className="overflow-hidden bg-white text-[#172B3A]">

      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-[#172B3A] text-white">

        {/* Background Decorations */}
        <div className="absolute -right-32 -top-40 h-[500px] w-[500px] rounded-full border-[65px] border-white/[0.04]" />
        <div className="absolute -bottom-48 -left-32 h-[450px] w-[450px] rounded-full bg-[#1675C5]/15 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1350px] items-center gap-12 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:px-14 lg:py-28">

          {/* Hero Content */}
          <div>

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-4 py-2 text-sm font-medium text-[#65B8FF]">
              <HeartPulse size={16} />
              Comprehensive Healthcare Services
            </div>

            <h1 className="text-5xl font-bold leading-[1.15] tracking-tight sm:text-6xl">
              Healthcare
              <span className="block text-[#43A5F5]">
                Designed Around You.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-gray-300 sm:text-lg">
              From routine checkups to diagnostic support, discover
              healthcare services designed to support your health
              at every stage of life.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <a
                href="#our-services"
                className="inline-flex items-center gap-3 rounded-full bg-[#1675C5] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-black/20 transition hover:-translate-y-1 hover:bg-[#2588D5]"
              >
                Explore Services
                <ArrowRight size={18} />
              </a>

              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-full border border-white/30 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Book Appointment
              </Link>

            </div>

            {/* Hero Highlights */}
            <div className="mt-12 flex flex-wrap gap-7 border-t border-white/10 pt-8">

              <div className="flex items-center gap-3">
                <ShieldCheck size={23} className="text-[#43A5F5]" />
                <div>
                  <p className="text-sm font-semibold">Quality Focused</p>
                  <p className="mt-1 text-xs text-gray-400">Patient-centered care</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <HeartPulse size={23} className="text-[#43A5F5]" />
                <div>
                  <p className="text-sm font-semibold">Complete Care</p>
                  <p className="mt-1 text-xs text-gray-400">Multiple services</p>
                </div>
              </div>

            </div>
          </div>

          {/* Hero Image */}
          <div className="relative mx-auto w-full max-w-[530px]">

            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-[#1675C5]/30" />

            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=90"
              alt="Healthcare professional providing medical care"
              className="relative z-10 h-[350px] w-full rounded-[30px] object-cover shadow-2xl sm:h-[450px]"
            />

            <div className="absolute -bottom-7 -left-4 z-20 flex items-center gap-4 rounded-2xl bg-white p-5 text-[#172B3A] shadow-xl sm:-left-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E7F3FF] text-[#1675C5]">
                <Activity size={26} />
              </div>
              <div>
                <h3 className="font-bold">Your Health Matters</h3>
                <p className="mt-1 text-xs text-gray-500">
                  Care at every step
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* ================= INTRODUCTION ================= */}
      <section className="mx-auto max-w-[1250px] px-6 py-20 sm:px-10 lg:px-12">

        <div className="mx-auto max-w-3xl text-center">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#EAF5FF] px-4 py-2 text-sm font-semibold text-[#1675C5]">
            <Sparkles size={16} />
            What We Offer
          </div>

          <h2 className="text-4xl font-bold leading-tight sm:text-5xl">
            Medical Services For
            <span className="text-[#1675C5]"> Every Need.</span>
          </h2>

          <p className="mt-6 leading-8 text-gray-500">
            We aim to make healthcare easier to access through
            a range of medical services, professional guidance
            and a patient-focused approach.
          </p>

        </div>
      </section>


      {/* ================= MAIN SERVICES ================= */}
      <section id="our-services" className="scroll-mt-24 bg-[#F2F8FD] py-20">

        <div className="mx-auto max-w-[1250px] px-6 sm:px-10 lg:px-12">

          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[2px] text-[#1675C5]">
                Our Main Services
              </p>

              <h2 className="text-3xl font-bold sm:text-4xl">
                Care That Covers
                <span className="text-[#1675C5]"> Your Needs.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-gray-500">
              Explore our core healthcare services and find the
              support that matches your needs.
            </p>

          </div>

          <div className="grid gap-7 lg:grid-cols-3">

            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.number}
                  className="group relative overflow-hidden rounded-3xl border border-gray-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-9"
                >

                  <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#EAF5FF] transition duration-500 group-hover:scale-150" />

                  <div className="relative">

                    <div className="flex items-center justify-between">

                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF5FF] text-[#1675C5] transition group-hover:bg-[#1675C5] group-hover:text-white">
                        <Icon size={30} strokeWidth={1.7} />
                      </div>

                      <span className="text-4xl font-bold text-[#E2EEF8]">
                        {service.number}
                      </span>

                    </div>

                    <span className="mt-7 inline-block rounded-full bg-[#EAF5FF] px-3 py-1.5 text-xs font-semibold text-[#1675C5]">
                      {service.tag}
                    </span>

                    <h3 className="mt-5 text-xl font-bold">
                      {service.title}
                    </h3>

                    <p className="mt-4 min-h-[88px] text-sm leading-7 text-gray-500">
                      {service.description}
                    </p>

                    <div className="my-7 h-px bg-gray-100" />

                    <h4 className="mb-5 text-sm font-bold">
                      What We Offer
                    </h4>

                    <ul className="space-y-4">
                      {service.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-3 text-sm text-gray-500">
                          <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#1675C5]" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <Link
                      to={service.link}
                      className="mt-9 flex items-center justify-between rounded-xl bg-[#EDF6FF] px-5 py-4 text-sm font-bold text-[#1675C5] transition hover:bg-[#1675C5] hover:text-white"
                    >
                      Explore Service
                      <ArrowRight size={18} />
                    </Link>

                  </div>
                </div>
              );
            })}

          </div>
        </div>
      </section>


      {/* ================= ADDITIONAL SERVICES ================= */}
      <section className="mx-auto max-w-[1250px] px-6 py-24 sm:px-10 lg:px-12">

        <div className="mb-12 text-center">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#EAF5FF] px-4 py-2 text-sm font-semibold text-[#1675C5]">
            <Activity size={16} />
            More Healthcare Support
          </div>

          <h2 className="text-4xl font-bold">
            Additional Areas of
            <span className="text-[#1675C5]"> Care.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-500">
            Our approach goes beyond individual treatments.
            We aim to support patients with a broader range
            of healthcare needs.
          </p>

        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {additionalServices.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className="rounded-2xl border border-gray-100 bg-white p-7 transition duration-300 hover:border-[#BBDFFA] hover:shadow-lg"
              >

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#EAF5FF] text-[#1675C5]">
                  <Icon size={26} />
                </div>

                <h3 className="text-lg font-bold">{service.title}</h3>

                <p className="mt-3 text-sm leading-7 text-gray-500">
                  {service.description}
                </p>

              </div>
            );
          })}

        </div>
      </section>


      {/* ================= APPROACH SECTION ================= */}
      <section className="overflow-hidden bg-[#172B3A] py-24 text-white">

        <div className="mx-auto grid max-w-[1250px] items-center gap-14 px-6 sm:px-10 lg:grid-cols-2 lg:px-12">

          <div className="relative">

            <img
              src="https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&w=1000&q=85"
              alt="Doctor consulting with a patient"
              className="h-[380px] w-full rounded-[30px] object-cover sm:h-[470px]"
            />

            <div className="absolute -bottom-7 right-5 rounded-2xl border border-white/10 bg-[#243D50] p-5 shadow-xl sm:right-[-25px]">
              <div className="flex items-center gap-3">
                <HeartPulse size={30} className="text-[#43A5F5]" />
                <div>
                  <h3 className="font-bold">Patient First</h3>
                  <p className="mt-1 text-xs text-gray-400">
                    Care with compassion
                  </p>
                </div>
              </div>
            </div>

          </div>

          <div className="lg:pl-8">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-4 py-2 text-sm font-semibold text-[#65B8FF]">
              <Heart size={16} />
              Our Approach
            </div>

            <h2 className="text-4xl font-bold leading-tight sm:text-5xl">
              Healthcare With
              <span className="block text-[#43A5F5]">
                A Human Touch.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-gray-400">
              We understand that every patient has different healthcare
              needs. That is why we focus on providing respectful,
              attentive and personalized experiences.
            </p>

            <div className="mt-9 space-y-6">

              {[
                "Understanding individual patient needs",
                "Clear communication and medical guidance",
                "A comfortable and welcoming environment",
                "Commitment to quality and patient safety",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="shrink-0 text-[#43A5F5]" />
                  <p className="text-sm text-gray-300">{item}</p>
                </div>
              ))}

            </div>

            <Link
              to="/about"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#1675C5] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#2588D5]"
            >
              Learn About Us
              <ArrowRight size={18} />
            </Link>

          </div>
        </div>
      </section>


      {/* ================= WHY CHOOSE OUR SERVICES ================= */}
      <section className="mx-auto max-w-[1250px] px-6 py-24 sm:px-10 lg:px-12">

        <div className="mx-auto mb-14 max-w-2xl text-center">

          <p className="mb-4 text-sm font-bold uppercase tracking-[2px] text-[#1675C5]">
            The CarePoint Difference
          </p>

          <h2 className="text-4xl font-bold sm:text-5xl">
            Your Health Deserves
            <span className="text-[#1675C5]"> The Best.</span>
          </h2>

        </div>

        <div className="grid gap-8 md:grid-cols-3">

          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <div key={index} className="flex gap-5 rounded-2xl bg-[#F2F8FD] p-7">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white text-[#1675C5] shadow-sm">
                  <Icon size={26} />
                </div>

                <div>
                  <h3 className="text-lg font-bold">{reason.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {reason.description}
                  </p>
                </div>
              </div>
            );
          })}

        </div>
      </section>


      {/* ================= APPOINTMENT CTA ================= */}
      <section className="px-6 pb-24 sm:px-10 lg:px-12">

        <div className="relative mx-auto max-w-[1250px] overflow-hidden rounded-[30px] bg-[#EAF5FF] px-7 py-16 text-center sm:px-14">

          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border-[45px] border-[#1675C5]/10" />

          <div className="relative z-10 mx-auto max-w-2xl">

            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#1675C5] shadow-sm">
              <CalendarDays size={30} />
            </div>

            <h2 className="text-3xl font-bold sm:text-5xl">
              Ready to Take Care of Your Health?
            </h2>

            <p className="mt-6 leading-8 text-gray-500">
              Connect with our team and take the next step
              towards better healthcare.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">

              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-[#1675C5] px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#105D9D]"
              >
                Book Appointment
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-full border border-[#1675C5] px-7 py-4 text-sm font-semibold text-[#1675C5] transition hover:bg-white"
              >
                <PhoneCall size={17} />
                Contact Us
              </Link>

            </div>
          </div>
        </div>
      </section>

    </main>
  );
};

export default Services;
