
import React from "react";
import { Link } from "react-router-dom";
import {
  HeartPulse,
  Stethoscope,
  FlaskConical,
  Ambulance,
  ArrowRight,
  ShieldCheck,
  Clock3,
  Users,
  Award,
  CalendarDays,
  Star,
  CheckCircle2,
  PhoneCall,
  Activity,
  Heart,
  Quote,
  ChevronRight,
} from "lucide-react";

const Home = () => {
  const services = [
    {
      icon: Stethoscope,
      title: "General Checkup",
      description:
        "Stay healthy with routine health examinations and preventive care.",
      link: "/services/general-checkup",
      number: "01",
    },
    {
      icon: FlaskConical,
      title: "Laboratory & Diagnostics",
      description:
        "Accurate medical tests and reliable diagnostic services.",
      link: "/services/laboratory-diagnostics",
      number: "02",
    },
    {
      icon: Ambulance,
      title: "Emergency Care",
      description:
        "Immediate medical assistance when you need it most.",
      link: "/services/emergency-care",
      number: "03",
    },
  ];

  const doctors = [
    {
      name: "Dr. James Wilson",
      specialty: "General Physician",
      image:
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=700&q=85",
      experience: "12+ Years Experience",
    },
    {
      name: "Dr. Sarah Johnson",
      specialty: "Cardiologist",
      image:
        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=85",
      experience: "10+ Years Experience",
    },
    {
      name: "Dr. Robert Smith",
      specialty: "Neurologist",
      image:
        "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=700&q=85",
      experience: "15+ Years Experience",
    },
    {
      name: "Dr. Emily Davis",
      specialty: "Pediatrician",
      image:
        "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=700&q=85",
      experience: "8+ Years Experience",
    },
  ];

  const features = [
    {
      icon: HeartPulse,
      title: "Patient-First Approach",
      description:
        "We put your comfort, health and well-being at the center of everything.",
    },
    {
      icon: ShieldCheck,
      title: "Trusted Medical Care",
      description:
        "Professional healthcare with a focus on safety and quality.",
    },
    {
      icon: Clock3,
      title: "Convenient Scheduling",
      description:
        "Flexible appointments designed around your daily routine.",
    },
    {
      icon: Activity,
      title: "Modern Facilities",
      description:
        "Modern equipment and facilities for better healthcare experiences.",
    },
  ];

  const testimonials = [
    {
      name: "Michael Anderson",
      role: "Patient",
      text: "The staff was incredibly kind and professional. The entire experience was comfortable and well organized.",
    },
    {
      name: "Sophia Williams",
      role: "Patient",
      text: "I really appreciate the care and attention I received. The doctors explained everything clearly.",
    },
    {
      name: "Daniel Thomas",
      role: "Patient",
      text: "A welcoming clinic with friendly staff and excellent service. I would definitely recommend it.",
    },
  ];

  return (
    <main className="overflow-hidden bg-white text-[#172B3A]">

      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-[#EDF6FF]">

        {/* Background Decorations */}
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full border-[45px] border-[#DCEEFF] opacity-70" />
        <div className="absolute right-[-100px] top-20 h-96 w-96 rounded-full bg-[#D8EDFF] blur-3xl opacity-60" />

        <div className="relative mx-auto grid max-w-[1350px] items-center gap-10 px-6 pb-24 pt-16 sm:px-10 lg:min-h-[570px] lg:grid-cols-2 lg:px-14 lg:pb-28 lg:pt-12">

          {/* Hero Content */}
          <div className="relative z-10">

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#D5E9FC] bg-white/80 px-4 py-2 text-sm font-medium text-[#1675C5] shadow-sm">
              <Heart size={15} className="fill-[#1675C5]" />
              Trusted Healthcare for a Healthier Tomorrow
            </div>

            <h1 className="max-w-[650px] text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-[68px]">
              Your Health,
              <span className="block text-[#1675C5]">
                Our Priority.
              </span>
            </h1>

            <p className="mt-7 max-w-[510px] text-base leading-8 text-[#64778A] sm:text-lg">
              Quality medical care, advanced treatment and compassionate
              support — all under one roof. Your journey to better health
              starts here.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">

              <Link
                to="/contact"
                className="group flex items-center gap-3 rounded-full bg-[#1675C5] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition duration-300 hover:-translate-y-1 hover:bg-[#105D9D]"
              >
                Book Appointment
                <ArrowRight size={18} className="transition group-hover:translate-x-1" />
              </Link>

              <Link
                to="/about"
                className="flex items-center gap-2 rounded-full border border-[#1675C5] bg-white px-7 py-4 text-sm font-semibold text-[#1675C5] transition hover:bg-[#1675C5] hover:text-white"
              >
                Learn More
              </Link>

            </div>

            {/* Trust Indicators */}
            <div className="mt-12 flex flex-wrap items-center gap-6">

              <div className="flex items-center gap-3">
                <div className="flex -space-x-3">
                  <img
                    src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=100&q=80"
                    className="h-10 w-10 rounded-full border-2 border-white object-cover"
                    alt="Doctor"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=100&q=80"
                    className="h-10 w-10 rounded-full border-2 border-white object-cover"
                    alt="Doctor"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=100&q=80"
                    className="h-10 w-10 rounded-full border-2 border-white object-cover"
                    alt="Doctor"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold">Expert Doctors</p>
                  <p className="text-xs text-gray-500">Dedicated professionals</p>
                </div>
              </div>

              <div className="hidden h-10 w-px bg-blue-200 sm:block" />

              <div>
                <div className="flex gap-1 text-[#F5AC32]">
                  {[1, 2, 3, 4, 5].map((item) => (
                    <Star key={item} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="mt-1 text-xs text-gray-500">
                  Quality Care & Support
                </p>
              </div>

            </div>
          </div>

          {/* Hero Image */}
          <div className="relative mx-auto w-full max-w-[540px] lg:ml-auto">

            <div className="absolute bottom-0 left-4 right-4 top-12 rounded-[45%_45%_25px_25px] bg-[#C9E5FC]" />

            <img
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1000&q=90"
              alt="Professional female doctor"
              className="relative z-10 mx-auto h-[430px] w-full rounded-[45%_45%_25px_25px] object-cover object-top sm:h-[510px]"
            />

            {/* Floating Emergency Card */}
            <div className="absolute right-[-5px] top-24 z-20 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl sm:right-[-25px]">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E5F3FF] text-[#1675C5]">
                <Clock3 size={25} />
              </div>
              <div>
                <h3 className="text-lg font-bold">24/7</h3>
                <p className="text-xs text-gray-500">Emergency Care</p>
              </div>
            </div>

            {/* Floating Medical Card */}
            <div className="absolute bottom-8 left-[-5px] z-20 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl sm:left-[-35px]">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E7F6F1] text-[#15966C]">
                <ShieldCheck size={25} />
              </div>
              <div>
                <h3 className="text-sm font-bold">Your Health First</h3>
                <p className="text-xs text-gray-500">Care you can trust</p>
              </div>
            </div>

          </div>
        </div>

        {/* Decorative Bottom Shape */}
        <div className="absolute bottom-0 left-0 h-12 w-full rounded-t-[50%] bg-white" />

      </section>


      {/* ================= SERVICES QUICK CARDS ================= */}
      <section className="relative z-20 mx-auto -mt-4 max-w-[1250px] px-6 sm:px-10 lg:px-12">

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <Link
                to={service.link}
                key={service.number}
                className="group flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_8px_30px_rgba(23,43,58,0.07)] transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#E7F3FF] text-[#1675C5] transition group-hover:bg-[#1675C5] group-hover:text-white">
                  <Icon size={29} strokeWidth={1.7} />
                </div>

                <div className="flex-1">
                  <h3 className="text-base font-bold">{service.title}</h3>
                  <p className="mt-2 text-xs leading-5 text-gray-500">
                    {service.description}
                  </p>
                </div>

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E7F3FF] text-[#1675C5] transition group-hover:bg-[#1675C5] group-hover:text-white">
                  <ArrowRight size={17} />
                </div>
              </Link>
            );
          })}

        </div>
      </section>


      {/* ================= STATISTICS ================= */}
      <section className="mx-auto max-w-[1250px] px-6 py-20 sm:px-10 lg:px-12">

        <div className="grid grid-cols-2 gap-8 rounded-3xl bg-[#F0F7FD] p-8 md:grid-cols-4 md:p-12">

          {[
            { icon: Users, number: "5,000+", label: "Happy Patients" },
            { icon: Stethoscope, number: "25+", label: "Medical Experts" },
            { icon: Award, number: "10+", label: "Years of Experience" },
            { icon: HeartPulse, number: "15+", label: "Medical Services" },
          ].map((stat, index) => {
            const Icon = stat.icon;

            return (
              <div key={index} className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#1675C5] shadow-sm">
                  <Icon size={26} />
                </div>
                <h3 className="text-3xl font-bold text-[#1675C5]">
                  {stat.number}
                </h3>
                <p className="mt-2 text-sm text-gray-500">{stat.label}</p>
              </div>
            );
          })}

        </div>
      </section>


      {/* ================= ABOUT SECTION ================= */}
      <section className="mx-auto max-w-[1350px] px-6 pb-24 sm:px-10 lg:px-14">

        <div className="grid items-center gap-14 lg:grid-cols-2">

          {/* About Images */}
          <div className="relative">

            <img
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=85"
              alt="Modern healthcare clinic"
              className="h-[350px] w-full rounded-[30px] object-cover sm:h-[450px]"
            />

            <div className="absolute -bottom-8 right-[-5px] rounded-2xl border-8 border-white bg-[#1675C5] p-6 text-white shadow-xl sm:right-[-20px]">
              <HeartPulse size={32} />
              <h3 className="mt-3 text-2xl font-bold">Better Care</h3>
              <p className="mt-1 text-xs text-blue-100">
                Better Living
              </p>
            </div>

            <div className="absolute -left-4 -top-5 -z-10 h-32 w-32 rounded-full bg-[#DCEEFF]" />
          </div>

          {/* About Content */}
          <div className="lg:pl-8">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#EAF5FF] px-4 py-2 text-sm font-semibold text-[#1675C5]">
              <Heart size={15} />
              About CarePoint Clinic
            </div>

            <h2 className="text-4xl font-bold leading-tight sm:text-5xl">
              Complete Care,
              <span className="block text-[#1675C5]">Close to You.</span>
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-500">
              At CarePoint Clinic, we believe that everyone deserves access
              to quality healthcare. Our mission is to provide personalized
              medical services through experienced professionals, modern
              facilities and compassionate patient care.
            </p>

            <div className="mt-8 space-y-5">

              {[
                "Experienced and qualified medical professionals",
                "Modern facilities and diagnostic services",
                "Patient-focused and compassionate healthcare",
                "Convenient appointment scheduling",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="shrink-0 text-[#1675C5]" />
                  <p className="text-sm font-medium text-[#405467]">{item}</p>
                </div>
              ))}

            </div>

            <Link
              to="/about"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#1675C5] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#105D9D]"
            >
              Discover Our Story
              <ArrowRight size={17} />
            </Link>

          </div>
        </div>
      </section>


      {/* ================= WHY CHOOSE US ================= */}
      <section className="bg-[#F0F7FD] py-24">

        <div className="mx-auto max-w-[1250px] px-6 sm:px-10 lg:px-12">

          <div className="mx-auto mb-14 max-w-2xl text-center">

            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#1675C5]">
              <ShieldCheck size={16} />
              Why Choose CarePoint
            </div>

            <h2 className="text-4xl font-bold sm:text-5xl">
              Healthcare You Can
              <span className="text-[#1675C5]"> Trust.</span>
            </h2>

            <p className="mt-5 leading-7 text-gray-500">
              We combine medical expertise, modern technology and
              compassionate care to give every patient a better experience.
            </p>

          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={index}
                  className="group rounded-2xl border border-blue-50 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E7F3FF] text-[#1675C5] transition group-hover:bg-[#1675C5] group-hover:text-white">
                    <Icon size={29} />
                  </div>

                  <h3 className="text-lg font-bold">{feature.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {feature.description}
                  </p>

                  <div className="mt-6 h-1 w-10 rounded-full bg-[#1675C5] transition-all duration-300 group-hover:w-20" />
                </div>
              );
            })}

          </div>
        </div>
      </section>


      {/* ================= DOCTORS SECTION ================= */}
      <section className="mx-auto max-w-[1350px] px-6 py-24 sm:px-10 lg:px-14">

        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">

          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#EAF5FF] px-4 py-2 text-sm font-semibold text-[#1675C5]">
              <Stethoscope size={16} />
              Our Expert Doctors
            </div>

            <h2 className="text-4xl font-bold sm:text-5xl">
              Meet Our <span className="text-[#1675C5]">Specialists.</span>
            </h2>

            <p className="mt-4 text-gray-500">
              Dedicated professionals committed to your well-being.
            </p>
          </div>

          <Link
            to="/doctors"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#1675C5] transition hover:gap-4"
          >
            View All Doctors <ArrowRight size={18} />
          </Link>

        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">

          {doctors.map((doctor, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >

              <div className="relative overflow-hidden bg-[#EAF5FF]">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="h-[280px] w-full object-cover object-top transition duration-500 group-hover:scale-105"
                />

                <div className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#1675C5] shadow-md">
                  <HeartPulse size={22} />
                </div>
              </div>

              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1675C5]">
                  {doctor.specialty}
                </p>

                <h3 className="mt-2 text-lg font-bold">{doctor.name}</h3>

                <p className="mt-2 text-xs text-gray-500">
                  {doctor.experience}
                </p>

                <Link
                  to="/doctors"
                  className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4 text-sm font-semibold text-[#1675C5]"
                >
                  View Profile
                  <ChevronRight size={18} />
                </Link>
              </div>

            </div>
          ))}

        </div>
      </section>


      {/* ================= TESTIMONIALS ================= */}
      <section className="bg-[#F0F7FD] py-24">

        <div className="mx-auto max-w-[1250px] px-6 sm:px-10 lg:px-12">

          <div className="mx-auto mb-14 max-w-2xl text-center">

            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#1675C5]">
              <Heart size={15} />
              Patient Experiences
            </div>

            <h2 className="text-4xl font-bold sm:text-5xl">
              What Our Patients
              <span className="text-[#1675C5]"> Say.</span>
            </h2>

            <p className="mt-5 leading-7 text-gray-500">
              Your trust and satisfaction inspire us to provide better
              healthcare every day.
            </p>

          </div>

          <div className="grid gap-6 md:grid-cols-3">

            {testimonials.map((review, index) => (
              <div
                key={index}
                className="rounded-2xl border border-blue-50 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg"
              >

                <Quote size={35} className="text-[#C5E4FF]" />

                <div className="mt-5 flex gap-1 text-[#F5AC32]">
                  {[1, 2, 3, 4, 5].map((item) => (
                    <Star key={item} size={15} fill="currentColor" />
                  ))}
                </div>

                <p className="mt-5 text-sm leading-7 text-gray-500">
                  "{review.text}"
                </p>

                <div className="mt-7 flex items-center gap-3 border-t border-gray-100 pt-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EAF5FF] text-lg font-bold text-[#1675C5]">
                    {review.name.charAt(0)}
                  </div>

                  <div>
                    <h3 className="text-sm font-bold">{review.name}</h3>
                    <p className="mt-1 text-xs text-gray-400">{review.role}</p>
                  </div>
                </div>

              </div>
            ))}

          </div>
        </div>
      </section>


      {/* ================= APPOINTMENT CTA ================= */}
      <section className="px-6 py-24 sm:px-10 lg:px-14">

        <div className="relative mx-auto max-w-[1250px] overflow-hidden rounded-[30px] bg-[#1675C5] px-7 py-14 text-center text-white sm:px-14 sm:py-20">

          {/* Background Decorations */}
          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border-[40px] border-white/10" />
          <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-white/5" />

          <div className="relative z-10 mx-auto max-w-2xl">

            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
              <CalendarDays size={32} />
            </div>

            <h2 className="text-3xl font-bold leading-tight sm:text-5xl">
              Take the First Step Towards Better Health.
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-blue-100 sm:text-base">
              Your health deserves attention. Schedule an appointment
              with our medical team and let us help you stay healthy.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">

              <Link
                to="/contact"
                className="flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#1675C5] transition hover:-translate-y-1 hover:bg-[#EAF5FF]"
              >
                Book Your Appointment
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/contact"
                className="flex items-center gap-3 rounded-full border border-white/50 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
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

export default Home;
