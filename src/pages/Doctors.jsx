
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Stethoscope,
  CalendarDays,
  Clock,
  HeartPulse,
  ShieldCheck,
  Award,
  UserRound,
  Phone,
  CheckCircle2,
  GraduationCap,
  Activity,
} from "lucide-react";

const Doctors = () => {
  const doctors = [
    {
      name: "Dr. Sarah Ahmed",
      specialty: "General Physician",
      experience: "General Healthcare",
      image:
        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=85",
      description:
        "Focused on general health assessments, preventive care and patient guidance.",
    },
    {
      name: "Dr. Ali Hassan",
      specialty: "Cardiology Specialist",
      experience: "Heart Health",
      image:
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=85",
      description:
        "Dedicated to cardiovascular health assessments and heart-related medical guidance.",
    },
    {
      name: "Dr. Ayesha Khan",
      specialty: "Pediatric Specialist",
      experience: "Child Healthcare",
      image:
        "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=800&q=85",
      description:
        "Committed to supporting children's health through attentive and compassionate care.",
    },
    {
      name: "Dr. Usman Malik",
      specialty: "Medical Specialist",
      experience: "Internal Medicine",
      image:
        "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=85",
      description:
        "Focused on evaluating general medical concerns and supporting ongoing care.",
    },
  ];

  const benefits = [
    {
      icon: HeartPulse,
      title: "Patient-Focused Care",
      description:
        "Every patient deserves attention, respect and a thoughtful approach to healthcare.",
    },
    {
      icon: ShieldCheck,
      title: "Professional Guidance",
      description:
        "Receive medical guidance from qualified healthcare professionals.",
    },
    {
      icon: Activity,
      title: "Preventive Healthcare",
      description:
        "Understand your health and take informed steps towards prevention and wellness.",
    },
    {
      icon: Clock,
      title: "Convenient Appointments",
      description:
        "Contact our team to ask about appointment arrangements and availability.",
    },
  ];

  return (
    <main className="overflow-hidden bg-white">

      {/* HERO SECTION */}
      <section className="relative bg-[#EAF5F2]">
        <div className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-[#83CBB5]/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#167C68]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:py-24 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-28">

          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#167C68]/15 bg-white/70 px-4 py-2 text-sm font-semibold text-[#167C68]">
              <Stethoscope size={17} />
              Meet Our Medical Team
            </div>

            <h1 className="max-w-2xl text-4xl leading-tight font-bold text-[#172B3A] sm:text-5xl lg:text-6xl">
              Experienced Care.
              <span className="block text-[#167C68]">
                Compassionate People.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
              Meet the healthcare professionals dedicated to helping
              patients understand their health, explore treatment options
              and make informed healthcare decisions.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#167C68] px-7 py-4 font-semibold text-white transition hover:bg-[#105D4E]"
              >
                Book an Appointment
                <ArrowRight size={19} />
              </Link>

              <a
                href="#our-doctors"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-[#167C68]/30 px-7 py-4 font-semibold text-[#167C68] transition hover:bg-[#167C68] hover:text-white"
              >
                Meet Our Doctors
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-7 gap-y-4 text-sm font-medium text-gray-600">
              <div className="flex items-center gap-2">
                <ShieldCheck size={19} className="text-[#167C68]" />
                Patient-Focused
              </div>
              <div className="flex items-center gap-2">
                <HeartPulse size={19} className="text-[#167C68]" />
                Compassionate Care
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-4 rounded-[2rem] bg-[#167C68]/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white bg-white p-3 shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=1200&q=85"
                alt="Healthcare professionals working together"
                className="h-[340px] w-full rounded-[1.5rem] object-cover sm:h-[440px]"
              />

              <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/60 bg-white/95 p-5 shadow-xl backdrop-blur">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF5F2] text-[#167C68]">
                    <UserRound size={25} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#172B3A]">
                      Your Health, Our Priority
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Healthcare with compassion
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
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=85"
              alt="Doctor consulting with a patient"
              className="h-[330px] w-full rounded-[2rem] object-cover sm:h-[440px]"
            />

            <div className="absolute -bottom-6 -right-3 rounded-2xl bg-[#167C68] p-5 text-white shadow-xl sm:-right-6 sm:p-7">
              <Stethoscope size={30} />
              <p className="mt-3 font-semibold">Medical Expertise</p>
              <p className="mt-1 text-sm text-green-100">
                Care with compassion
              </p>
            </div>
          </div>

          <div className="pt-5 lg:pt-0">
            <span className="font-semibold tracking-widest text-[#167C68] uppercase">
              Our Medical Team
            </span>

            <h2 className="mt-4 text-3xl leading-tight font-bold text-[#172B3A] sm:text-4xl">
              Healthcare Professionals Who Put Patients First
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Good healthcare begins with listening, understanding and
              building trust. Our doctors' section introduces the
              professionals who help patients navigate their healthcare
              journey.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              From general consultations to specialized medical guidance,
              finding the right healthcare professional is an important
              step towards better health.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Patient-centered communication",
                "Medical guidance and assessment",
                "A focus on health and wellbeing",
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
              Learn About CarePoint <ArrowRight size={19} />
            </Link>
          </div>

        </div>
      </section>

      {/* DOCTORS GRID */}
      <section
        id="our-doctors"
        className="bg-[#F3F9F7] px-5 py-20 sm:px-8 md:py-24 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-2xl text-center">
            <span className="font-semibold tracking-widest text-[#167C68] uppercase">
              Meet The Team
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#172B3A] sm:text-4xl">
              Meet Our Doctors
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Get to know our sample medical team and explore different
              areas of healthcare.
            </p>
          </div>

          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {doctors.map((doctor, index) => (
              <div
                key={index}
                className="group overflow-hidden rounded-3xl border border-[#DDECE7] bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="h-[280px] w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <div className="absolute bottom-4 left-4 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-[#167C68] shadow">
                    {doctor.experience}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#172B3A]">
                    {doctor.name}
                  </h3>

                  <p className="mt-2 font-semibold text-[#167C68]">
                    {doctor.specialty}
                  </p>

                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {doctor.description}
                  </p>

                  <Link
                    to="/contact"
                    className="mt-6 inline-flex items-center gap-2 font-semibold text-[#167C68] transition group-hover:gap-4"
                  >
                    Book Appointment <ArrowRight size={17} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-gray-500">
            Note: Doctor names, photographs and specialties shown here are
            illustrative placeholders. Replace them with verified clinic
            information before publishing.
          </p>

        </div>
      </section>

      {/* WHY CHOOSE OUR DOCTORS */}
      <section className="bg-[#172B3A] px-5 py-20 text-white sm:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-2xl text-center">
            <span className="font-semibold tracking-widest text-[#65C8B0] uppercase">
              The CarePoint Difference
            </span>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Care That Goes Beyond Treatment
            </h2>

            <p className="mt-5 leading-8 text-gray-300">
              Healthcare is about more than medical assessments. It is
              about making patients feel heard, respected and supported.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={index}
                  className="rounded-3xl border border-white/10 bg-white/5 p-7 transition hover:-translate-y-2 hover:bg-white/10"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#167C68] text-white">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 leading-7 text-gray-300">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* APPOINTMENT PROCESS */}
      <section className="px-5 py-20 sm:px-8 md:py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <div>
            <span className="font-semibold tracking-widest text-[#167C68] uppercase">
              Easy Appointment Process
            </span>

            <h2 className="mt-4 text-3xl leading-tight font-bold text-[#172B3A] sm:text-4xl">
              Take the First Step Towards Better Health
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Connecting with a healthcare professional should be simple.
              Contact our team to ask about available doctors and appointment
              arrangements.
            </p>

            <div className="mt-9 space-y-6">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF5F2] text-[#167C68]">
                  <Phone size={23} />
                </div>
                <div>
                  <h3 className="font-bold text-[#172B3A]">
                    Contact Our Team
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    Get in touch to discuss your healthcare needs.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF5F2] text-[#167C68]">
                  <CalendarDays size={23} />
                </div>
                <div>
                  <h3 className="font-bold text-[#172B3A]">
                    Ask About Availability
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    Find out about suitable appointment times.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF5F2] text-[#167C68]">
                  <GraduationCap size={23} />
                </div>
                <div>
                  <h3 className="font-bold text-[#172B3A]">
                    Meet Your Doctor
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    Discuss your concerns with a healthcare professional.
                  </p>
                </div>
              </div>
            </div>

            <Link
              to="/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#167C68] px-7 py-4 font-semibold text-white transition hover:bg-[#105D4E]"
            >
              Schedule an Appointment <ArrowRight size={19} />
            </Link>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1000&q=85"
              alt="Medical professional consulting a patient"
              className="h-[350px] w-full rounded-[2rem] object-cover sm:h-[470px]"
            />

            <div className="absolute -bottom-5 -left-3 flex items-center gap-4 rounded-2xl bg-white p-5 shadow-xl sm:-left-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF5F2] text-[#167C68]">
                <Award size={26} />
              </div>
              <div>
                <p className="font-bold text-[#172B3A]">
                  Quality Healthcare
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  Your wellbeing matters
                </p>
              </div>
            </div>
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
              <HeartPulse size={32} />
            </div>

            <h2 className="mt-7 text-3xl leading-tight font-bold sm:text-4xl">
              Your Health Journey Starts Here
            </h2>

            <p className="mt-5 leading-8 text-green-100">
              Connect with our team and take the next step towards
              understanding your healthcare options.
            </p>

            <Link
              to="/contact"
              className="mt-9 inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 font-bold text-[#167C68] transition hover:bg-[#172B3A] hover:text-white"
            >
              Get in Touch <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
};

export default Doctors;
