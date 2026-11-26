
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Activity,
  Microscope,
  TestTube,
  Droplets,
  HeartPulse,
  Scan,
  ShieldCheck,
  Clock,
  CheckCircle2,
  ClipboardList,
  Stethoscope,
  FlaskConical,
  CalendarDays,
  FileText,
} from "lucide-react";

const LaboratoryAndDiagnostics = () => {
  const tests = [
    {
      icon: Droplets,
      title: "Blood Tests",
      description:
        "Blood testing helps provide useful information about general health and different body functions.",
    },
    {
      icon: HeartPulse,
      title: "Heart Health Tests",
      description:
        "Diagnostic assessments that help healthcare professionals evaluate cardiovascular health.",
    },
    {
      icon: Activity,
      title: "Diabetes Screening",
      description:
        "Blood glucose and related tests that help assess and monitor blood sugar levels.",
    },
    {
      icon: Microscope,
      title: "Laboratory Analysis",
      description:
        "Careful examination of collected samples to support accurate medical assessment.",
    },
    {
      icon: Scan,
      title: "Diagnostic Imaging",
      description:
        "Imaging assessments that can help doctors understand internal structures and conditions.",
    },
    {
      icon: TestTube,
      title: "Urine Tests",
      description:
        "Urine analysis that may help identify signs of infection and other health concerns.",
    },
  ];

  const benefits = [
    "Support for informed medical decisions",
    "Clear communication about test procedures",
    "Organized diagnostic process",
    "Professional guidance from healthcare staff",
  ];

  const steps = [
    {
      number: "01",
      title: "Initial Consultation",
      description:
        "Discuss your health concerns and testing needs with a healthcare professional.",
    },
    {
      number: "02",
      title: "Test Preparation",
      description:
        "Receive instructions about any preparation needed before your test.",
    },
    {
      number: "03",
      title: "Sample Collection",
      description:
        "Complete the required sample collection or diagnostic procedure.",
    },
    {
      number: "04",
      title: "Results & Guidance",
      description:
        "Discuss your results with a qualified healthcare professional.",
    },
  ];

  return (
    <main className="overflow-hidden bg-white">

      {/* HERO SECTION */}
      <section className="relative bg-[#172B3A] text-white">
        <div className="absolute -top-32 -right-20 h-96 w-96 rounded-full bg-[#1675C5]/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#43A5F5]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:py-24 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-28">

          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-blue-200">
              <FlaskConical size={16} />
              Laboratory & Diagnostics
            </div>

            <h1 className="max-w-2xl text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
              Better Insights.
              <span className="block text-[#65B8FF]">
                Better Healthcare.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-gray-300 sm:text-lg">
              Diagnostic testing plays an important role in understanding
              your health. Explore laboratory and diagnostic services designed
              to support informed healthcare decisions.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#1675C5] px-7 py-4 font-semibold text-white transition hover:bg-[#258CE0]"
              >
                Book an Appointment
                <ArrowRight size={19} />
              </Link>

              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-[#172B3A]"
              >
                Explore Services
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-4 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-[#65B8FF]" />
                Patient-focused care
              </div>
              <div className="flex items-center gap-2">
                <ClipboardList size={18} className="text-[#65B8FF]" />
                Diagnostic guidance
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-4 rounded-[2rem] bg-[#1675C5]/20 blur-2xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 p-3 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1200&q=85"
                alt="Laboratory professional working with diagnostic samples"
                className="h-[340px] w-full rounded-[1.5rem] object-cover sm:h-[440px]"
              />

              <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/20 bg-white/95 p-5 text-[#172B3A] shadow-xl backdrop-blur">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF5FF] text-[#1675C5]">
                    <Microscope size={25} />
                  </div>
                  <div>
                    <h3 className="font-bold">Diagnostic Support</h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Helping you understand your health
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
              src="https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1000&q=85"
              alt="Medical laboratory equipment"
              className="h-[330px] w-full rounded-[2rem] object-cover sm:h-[440px]"
            />
            <div className="absolute -bottom-6 -right-3 rounded-2xl bg-[#1675C5] p-5 text-white shadow-xl sm:-right-6 sm:p-7">
              <FlaskConical size={30} />
              <p className="mt-3 font-semibold">Diagnostic Care</p>
              <p className="mt-1 text-sm text-blue-100">
                Focused on your health
              </p>
            </div>
          </div>

          <div className="pt-5 lg:pt-0">
            <span className="font-semibold tracking-widest text-[#1675C5] uppercase">
              Understanding Your Health
            </span>

            <h2 className="mt-4 text-3xl leading-tight font-bold text-[#172B3A] sm:text-4xl">
              The Importance of Laboratory & Diagnostic Testing
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Medical tests provide valuable information that helps
              healthcare professionals assess health conditions, investigate
              symptoms and monitor treatment progress.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              At CarePoint Clinic, our goal is to make the diagnostic journey
              easier to understand by helping patients learn about testing
              options and the next steps in their care.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Understand your health concerns",
                "Support your doctor's assessment",
                "Monitor important health indicators",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2
                    size={21}
                    className="shrink-0 text-[#1675C5]"
                  />
                  <span className="font-medium text-[#172B3A]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Link
              to="/contact"
              className="mt-9 inline-flex items-center gap-2 font-semibold text-[#1675C5] transition hover:gap-4"
            >
              Talk to Our Team <ArrowRight size={19} />
            </Link>
          </div>

        </div>
      </section>

      {/* TESTS AND SERVICES */}
      <section className="bg-[#F2F8FD] px-5 py-20 sm:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-2xl text-center">
            <span className="font-semibold tracking-widest text-[#1675C5] uppercase">
              Our Diagnostic Categories
            </span>
            <h2 className="mt-4 text-3xl font-bold text-[#172B3A] sm:text-4xl">
              Explore Our Testing Services
            </h2>
            <p className="mt-5 leading-8 text-gray-600">
              Learn about common laboratory and diagnostic testing
              categories that may be recommended as part of your healthcare.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tests.map((test, index) => {
              const Icon = test.icon;

              return (
                <div
                  key={index}
                  className="group rounded-3xl border border-blue-100 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-[#1675C5]/30 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF5FF] text-[#1675C5] transition group-hover:bg-[#1675C5] group-hover:text-white">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-[#172B3A]">
                    {test.title}
                  </h3>

                  <p className="mt-3 leading-7 text-gray-600">
                    {test.description}
                  </p>

                  <Link
                    to="/contact"
                    className="mt-6 inline-flex items-center gap-2 font-semibold text-[#1675C5] transition group-hover:gap-4"
                  >
                    Learn More <ArrowRight size={17} />
                  </Link>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* WHY DIAGNOSTICS MATTER */}
      <section className="bg-[#172B3A] px-5 py-20 text-white sm:px-8 md:py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <div>
            <span className="font-semibold tracking-widest text-[#65B8FF] uppercase">
              Why Diagnostic Testing Matters
            </span>

            <h2 className="mt-4 text-3xl leading-tight font-bold sm:text-4xl">
              Information That Supports Better Healthcare Decisions
            </h2>

            <p className="mt-6 leading-8 text-gray-300">
              Diagnostic testing can help healthcare professionals
              investigate symptoms, identify possible health concerns and
              make informed recommendations about your care.
            </p>

            <div className="mt-9 space-y-5">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2
                    size={22}
                    className="mt-0.5 shrink-0 text-[#65B8FF]"
                  />
                  <p className="text-gray-200">{benefit}</p>
                </div>
              ))}
            </div>

            <Link
              to="/contact"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#1675C5] px-7 py-4 font-semibold transition hover:bg-[#258CE0]"
            >
              Contact Our Team <ArrowRight size={19} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            <div className="rounded-3xl bg-white/10 p-6 sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1675C5]">
                <Microscope size={25} />
              </div>
              <h3 className="mt-6 text-lg font-bold sm:text-xl">
                Medical Insight
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-300">
                Testing can provide information about different aspects of
                your health.
              </p>
            </div>

            <div className="mt-10 rounded-3xl bg-[#1675C5] p-6 sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
                <ShieldCheck size={25} />
              </div>
              <h3 className="mt-6 text-lg font-bold sm:text-xl">
                Informed Care
              </h3>
              <p className="mt-3 text-sm leading-7 text-blue-100">
                Results can help your healthcare professional plan the next
                steps.
              </p>
            </div>

            <div className="rounded-3xl bg-[#1675C5] p-6 sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
                <FileText size={25} />
              </div>
              <h3 className="mt-6 text-lg font-bold sm:text-xl">
                Health Records
              </h3>
              <p className="mt-3 text-sm leading-7 text-blue-100">
                Medical test results can support ongoing health monitoring.
              </p>
            </div>

            <div className="mt-10 rounded-3xl bg-white/10 p-6 sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1675C5]">
                <Stethoscope size={25} />
              </div>
              <h3 className="mt-6 text-lg font-bold sm:text-xl">
                Medical Guidance
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-300">
                Healthcare professionals help explain results and possible
                next steps.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* PROCESS */}
      <section className="px-5 py-20 sm:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-2xl text-center">
            <span className="font-semibold tracking-widest text-[#1675C5] uppercase">
              Simple Process
            </span>
            <h2 className="mt-4 text-3xl font-bold text-[#172B3A] sm:text-4xl">
              Your Diagnostic Journey
            </h2>
            <p className="mt-5 leading-8 text-gray-600">
              Understanding what happens at each stage can make your
              diagnostic experience more comfortable.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative rounded-3xl border border-gray-100 bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:shadow-lg"
              >
                <span className="text-4xl font-bold text-[#1675C5]/20">
                  {step.number}
                </span>

                <div className="mt-5 h-1 w-12 rounded-full bg-[#1675C5]" />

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

      {/* IMPORTANT NOTE */}
      <section className="bg-[#EAF5FF] px-5 py-12 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 rounded-3xl border border-blue-100 bg-white p-7 sm:flex-row sm:items-center sm:p-9">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#EAF5FF] text-[#1675C5]">
            <ClipboardList size={28} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#172B3A]">
              Need Help Choosing a Test?
            </h3>
            <p className="mt-2 leading-7 text-gray-600">
              Not every test is suitable for every person. Speak with a
              qualified healthcare professional to understand which tests
              may be appropriate for your needs.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-20 sm:px-8 md:py-24 lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#1675C5] px-7 py-14 text-center text-white sm:px-12 sm:py-16">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#172B3A]/20 blur-2xl" />

          <div className="relative mx-auto max-w-2xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
              <CalendarDays size={31} />
            </div>

            <h2 className="mt-7 text-3xl leading-tight font-bold sm:text-4xl">
              Take the Next Step Towards Understanding Your Health
            </h2>

            <p className="mt-5 leading-8 text-blue-100">
              Have questions about laboratory or diagnostic testing?
              Contact our team to discuss your healthcare needs.
            </p>

            <Link
              to="/contact"
              className="mt-9 inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 font-bold text-[#1675C5] transition hover:bg-[#172B3A] hover:text-white"
            >
              Get in Touch <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
};

export default LaboratoryAndDiagnostics;
