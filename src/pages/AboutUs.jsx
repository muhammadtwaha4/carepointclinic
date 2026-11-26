
import React from "react";
import { Link } from "react-router-dom";
import {
  HeartPulse,
  ShieldCheck,
  Target,
  Eye,
  Users,
  Stethoscope,
  Award,
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  Heart,
  Sparkles,
  HandHeart,
  Microscope,
  Building2,
  CalendarDays, // Add this
} from "lucide-react";
const AboutUs = () => {
  const values = [
    {
      icon: Heart,
      title: "Compassion",
      description:
        "We treat every patient with kindness, respect and genuine care.",
    },
    {
      icon: ShieldCheck,
      title: "Trust & Safety",
      description:
        "We prioritize patient safety, privacy and reliable medical practices.",
    },
    {
      icon: Award,
      title: "Excellence",
      description:
        "We continuously strive to improve our services and healthcare standards.",
    },
    {
      icon: Users,
      title: "Patient First",
      description:
        "Every decision we make is focused on the needs of our patients.",
    },
  ];

  const highlights = [
    {
      icon: Stethoscope,
      title: "Expert Medical Team",
      description: "Dedicated healthcare professionals focused on quality treatment.",
    },
    {
      icon: Building2,
      title: "Modern Facilities",
      description: "Comfortable clinical spaces and modern medical equipment.",
    },
    {
      icon: Microscope,
      title: "Reliable Diagnostics",
      description: "Diagnostic services that support informed medical decisions.",
    },
    {
      icon: HandHeart,
      title: "Personalized Care",
      description: "A thoughtful approach that respects every patient's needs.",
    },
  ];

  return (
    <main className="overflow-hidden bg-white text-[#172B3A]">

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-[#EDF6FF]">

        <div className="absolute -right-32 -top-40 h-[450px] w-[450px] rounded-full border-[65px] border-white/50" />
        <div className="absolute -bottom-40 -left-32 h-[400px] w-[400px] rounded-full bg-[#D7EBFC] blur-3xl" />

        <div className="relative mx-auto grid max-w-[1350px] items-center gap-12 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:px-14 lg:py-24">

          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-[#1675C5]">
              <HeartPulse size={16} />
              Get to Know CarePoint
            </div>

            <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
              Caring For You,
              <span className="block text-[#1675C5]">
                Every Step.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-gray-500 sm:text-lg">
              We believe healthcare should be personal, accessible and
              compassionate. At CarePoint Clinic, your well-being is at
              the heart of everything we do.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/services"
                className="inline-flex items-center gap-3 rounded-full bg-[#1675C5] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-[#105D9D]"
              >
                Explore Our Services
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#1675C5] bg-white px-7 py-4 text-sm font-semibold text-[#1675C5] transition hover:bg-[#1675C5] hover:text-white"
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[530px]">

            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-[#CFE7FC]" />

            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85"
              alt="Healthcare professionals working together"
              className="relative z-10 h-[350px] w-full rounded-[30px] object-cover shadow-2xl sm:h-[440px]"
            />

            <div className="absolute -bottom-7 -left-4 z-20 flex items-center gap-4 rounded-2xl bg-white p-5 shadow-xl sm:-left-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#E7F3FF] text-[#1675C5]">
                <HeartPulse size={30} />
              </div>
              <div>
                <h3 className="text-lg font-bold">Care That Matters</h3>
                <p className="mt-1 text-xs text-gray-500">
                  Your health, our commitment
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>


      {/* ================= OUR STORY ================= */}
      <section className="mx-auto max-w-[1350px] px-6 py-24 sm:px-10 lg:px-14">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          <div className="relative">

            <div className="grid grid-cols-2 gap-4">

              <img
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=700&q=85"
                alt="Modern clinic building"
                className="mt-12 h-[240px] w-full rounded-2xl object-cover sm:h-[300px]"
              />

              <img
                src="https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=700&q=85"
                alt="Medical professional"
                className="h-[240px] w-full rounded-2xl object-cover sm:h-[300px]"
              />

            </div>

            <div className="absolute -bottom-7 left-1/2 flex w-[85%] -translate-x-1/2 items-center gap-4 rounded-2xl bg-[#1675C5] p-5 text-white shadow-xl">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15">
                <HandHeart size={27} />
              </div>
              <div>
                <h3 className="font-bold">Healthcare With Heart</h3>
                <p className="mt-1 text-xs text-blue-100">
                  Compassion in every interaction
                </p>
              </div>
            </div>

          </div>

          <div className="lg:pl-6">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#EAF5FF] px-4 py-2 text-sm font-semibold text-[#1675C5]">
              <Sparkles size={16} />
              Our Story
            </div>

            <h2 className="text-4xl font-bold leading-tight sm:text-5xl">
              More Than a Clinic,
              <span className="block text-[#1675C5]">
                A Place That Cares.
              </span>
            </h2>

            <p className="mt-7 text-base leading-8 text-gray-500">
              CarePoint Clinic was built around a simple belief: every
              individual deserves quality healthcare and personal attention.
              We aim to create a welcoming environment where patients feel
              comfortable, respected and supported.
            </p>

            <p className="mt-5 text-base leading-8 text-gray-500">
              Through professional medical services, modern facilities
              and a dedicated team, we work to make healthcare experiences
              easier and more reassuring for everyone.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-5">

              <div className="border-l-4 border-[#1675C5] pl-4">
                <h3 className="text-2xl font-bold">Quality</h3>
                <p className="mt-1 text-sm text-gray-500">
                  In every service
                </p>
              </div>

              <div className="border-l-4 border-[#1675C5] pl-4">
                <h3 className="text-2xl font-bold">Compassion</h3>
                <p className="mt-1 text-sm text-gray-500">
                  In every interaction
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>


      {/* ================= MISSION & VISION ================= */}
      <section className="relative overflow-hidden bg-[#172B3A] py-24 text-white">

        <div className="absolute -right-20 -top-40 h-96 w-96 rounded-full border-[60px] border-white/[0.04]" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[#1675C5]/10 blur-3xl" />

        <div className="relative mx-auto max-w-[1250px] px-6 sm:px-10 lg:px-12">

          <div className="mx-auto mb-14 max-w-2xl text-center">

            <p className="mb-4 text-sm font-semibold uppercase tracking-[3px] text-[#65B8FF]">
              What Drives Us
            </p>

            <h2 className="text-4xl font-bold sm:text-5xl">
              Our Mission & Vision
            </h2>

            <p className="mt-5 leading-7 text-gray-400">
              Our purpose and direction guide every decision we make
              in delivering better healthcare.
            </p>

          </div>

          <div className="grid gap-7 md:grid-cols-2">

            <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-8 transition hover:bg-white/[0.08] sm:p-11">

              <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1675C5]">
                <Target size={32} />
              </div>

              <p className="text-sm font-semibold uppercase tracking-[2px] text-[#65B8FF]">
                Our Mission
              </p>

              <h3 className="mt-4 text-3xl font-bold">
                Making Quality Care Accessible.
              </h3>

              <p className="mt-6 leading-8 text-gray-400">
                To provide reliable, compassionate and patient-focused
                healthcare through professional expertise, modern
                facilities and a commitment to continuous improvement.
              </p>

            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-8 transition hover:bg-white/[0.08] sm:p-11">

              <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1675C5]">
                <Eye size={32} />
              </div>

              <p className="text-sm font-semibold uppercase tracking-[2px] text-[#65B8FF]">
                Our Vision
              </p>

              <h3 className="mt-4 text-3xl font-bold">
                A Healthier Community.
              </h3>

              <p className="mt-6 leading-8 text-gray-400">
                To become a trusted healthcare destination known for
                excellence, innovation, compassionate service and
                positive contributions to community well-being.
              </p>

            </div>

          </div>
        </div>
      </section>


      {/* ================= OUR VALUES ================= */}
      <section className="mx-auto max-w-[1250px] px-6 py-24 sm:px-10 lg:px-12">

        <div className="mx-auto mb-14 max-w-2xl text-center">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#EAF5FF] px-4 py-2 text-sm font-semibold text-[#1675C5]">
            <Heart size={16} />
            Our Core Values
          </div>

          <h2 className="text-4xl font-bold sm:text-5xl">
            The Values Behind
            <span className="text-[#1675C5]"> Our Care.</span>
          </h2>

          <p className="mt-5 leading-7 text-gray-500">
            The principles that shape how we treat our patients
            and deliver our services every day.
          </p>

        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {values.map((value, index) => {
            const Icon = value.icon;

            return (
              <div
                key={index}
                className="group rounded-2xl border border-gray-100 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-[#B9DEFA] hover:shadow-xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF5FF] text-[#1675C5] transition group-hover:bg-[#1675C5] group-hover:text-white">
                  <Icon size={29} />
                </div>

                <h3 className="text-xl font-bold">{value.title}</h3>

                <p className="mt-4 text-sm leading-7 text-gray-500">
                  {value.description}
                </p>

                <div className="mt-7 h-1 w-10 rounded-full bg-[#1675C5] transition-all group-hover:w-20" />
              </div>
            );
          })}

        </div>
      </section>


      {/* ================= WHY CAREPOINT ================= */}
      <section className="bg-[#EDF6FF] py-24">

        <div className="mx-auto grid max-w-[1350px] items-center gap-14 px-6 sm:px-10 lg:grid-cols-2 lg:px-14">

          <div>

            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#1675C5]">
              <ShieldCheck size={16} />
              The CarePoint Difference
            </div>

            <h2 className="text-4xl font-bold leading-tight sm:text-5xl">
              Why Patients Choose
              <span className="block text-[#1675C5]">CarePoint Clinic.</span>
            </h2>

            <p className="mt-6 leading-8 text-gray-500">
              We understand that choosing a healthcare provider is
              an important decision. We strive to make every visit
              comfortable, professional and focused on your needs.
            </p>

            <div className="mt-9 space-y-6">

              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div key={index} className="flex items-start gap-4">

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#1675C5] shadow-sm">
                      <Icon size={24} />
                    </div>

                    <div>
                      <h3 className="font-bold">{item.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-gray-500">
                        {item.description}
                      </p>
                    </div>

                  </div>
                );
              })}

            </div>

          </div>

          <div className="relative">

            <img
              src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=1000&q=85"
              alt="Medical professional in a clinical environment"
              className="h-[400px] w-full rounded-[30px] object-cover shadow-xl sm:h-[540px]"
            />

            <div className="absolute -bottom-7 -left-3 rounded-2xl bg-white p-6 shadow-xl sm:-left-8">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E7F3FF] text-[#1675C5]">
                  <HeartPulse size={26} />
                </div>
                <div>
                  <h3 className="font-bold">Care Comes First</h3>
                  <p className="mt-1 text-xs text-gray-500">
                    Every patient, every time
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* ================= CTA ================= */}
      <section className="px-6 py-24 sm:px-10 lg:px-14">

        <div className="relative mx-auto max-w-[1250px] overflow-hidden rounded-[30px] bg-[#1675C5] px-7 py-16 text-center text-white sm:px-14">

          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border-[45px] border-white/10" />
          <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-white/5" />

          <div className="relative z-10 mx-auto max-w-2xl">

            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
              <CalendarDays size={31} />
            </div>

            <h2 className="text-3xl font-bold sm:text-5xl">
              We're Here for Your Health.
            </h2>

            <p className="mt-6 leading-8 text-blue-100">
              Let our dedicated medical team help you take the next
              step towards a healthier and happier life.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">

              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#1675C5] transition hover:-translate-y-1 hover:bg-[#EAF5FF]"
              >
                Book Appointment
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/doctors"
                className="inline-flex items-center gap-3 rounded-full border border-white/50 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Meet Our Doctors
                <Users size={18} />
              </Link>

            </div>
          </div>
        </div>
      </section>

    </main>
  );
};

export default AboutUs;
