import Link from "next/link";
import Head from "next/head";

export default function Home() {
  const services = [
    {
      title: "AI Infrastructure Consulting",
      description:
        "Designing high-performance, secure, and scalable AI-ready platforms with GPU-accelerated clusters and Kubernetes-native environments.",
      icon: "🤖",
      image: "/images/14.jpg",
    },
    {
      title: "Cloud & Kubernetes Modernization",
      description:
        "Transforming legacy workloads into cloud-native, resilient architectures using Red Hat OpenShift and multi-cloud ecosystems.",
      icon: "☁️",
      image: "/images/3.jpg",
    },
    {
      title: "Data Center Integration",
      description:
        "Turnkey deployments from structured cabling to high-density compute infrastructure for mission-critical applications.",
      icon: "🏢",
      image: "/images/4.jpg",
    },
    {
      title: "Enterprise Cloud Migration",
      description:
        "Secure, seamless migration to Oracle Cloud Infrastructure with minimal downtime and maximum performance.",
      icon: "🚀",
      image: "/images/5.jpg",
    },
    {
      title: "AI-Driven Automation",
      description:
        "Integrating AI, data, and automation workflows to drive business value and operational efficiency.",
      icon: "⚡",
      image: "/images/12.jpg",
    },
    {
      title: "Managed IT Services",
      description:
        "Proactive 24/7 support ensuring maximum uptime and operational assurance for your critical infrastructure.",
      icon: "🛡️",
      image: "/images/13.jpg",
    },
  ];

  const features = [
    {
      title: "Multi-Cloud Orchestration",
      description:
        "Seamlessly manage workloads across AWS, Azure, GCP, and OCI",
      icon: "🌐",
    },
    {
      title: "GPU-Accelerated Computing",
      description:
        "High-performance AI/ML workloads with optimized GPU clusters",
      icon: "💻",
    },
    {
      title: "Kubernetes Native",
      description:
        "Container orchestration with OpenShift and enterprise-grade security",
      icon: "⚙️",
    },
    {
      title: "24/7 Expert Support",
      description:
        "Round-the-clock monitoring and support for mission-critical systems",
      icon: "🎯",
    },
  ];

  return (
    <>
      <Head>
        <title>
          I-Sys Infotech Solutions | AI Infrastructure Consulting & IT Solutions
        </title>
      </Head>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-600 via-amber-500 to-green-500 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/images/4.png"
            alt="Data Center"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600/90 via-amber-500/90 to-green-500/90"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                End-to-End AI Infrastructure Consulting
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-orange-100">
                Accelerating Digital Transformation through Secure, Scalable,
                and High-Performance AI-Ready Infrastructure
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="px-8 py-4 bg-white text-orange-600 rounded-lg font-bold text-lg hover:bg-orange-50 transform hover:scale-105 transition-all duration-300 text-center shadow-xl"
                >
                  Get Started
                </Link>
                <Link
                  href="/solutions"
                  className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-bold text-lg hover:bg-white hover:text-orange-600 transition-all duration-300 text-center"
                >
                  Explore Solutions
                </Link>
              </div>
            </div>
            <div className="hidden md:block animate-float">
              <img
                src="/images/6.jpg"
                alt="AI Infrastructure"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold gradient-text-orange mb-2">
                100+
              </div>
              <div className="text-gray-600 font-semibold">
                Projects Delivered
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold gradient-text-green mb-2">
                50+
              </div>
              <div className="text-gray-600 font-semibold">
                Enterprise Clients
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold gradient-text-orange mb-2">
                99.9%
              </div>
              <div className="text-gray-600 font-semibold">Uptime SLA</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold gradient-text-green mb-2">
                24/7
              </div>
              <div className="text-gray-600 font-semibold">Expert Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text-orange">
              Who We Are
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-green-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              I-Sys Infotech Solutions is a specialized IT Infrastructure
              Consulting and Managed Services provider delivering complete
              turnkey solutions
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/images/3.png"
                alt="Multi-Cloud Infrastructure"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                From structured cabling and data center deployments to advanced
                AI/ML infrastructure, GPU-accelerated environments, cloud-native
                platforms, and enterprise workloads, we deliver excellence at
                every layer.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                With deep expertise across Kubernetes (OpenShift), Oracle Cloud
                Infrastructure (OCI), multi-cloud ecosystems, and high-density
                compute and storage architectures, we help organizations design,
                build, and operate resilient AI-ready environments.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-orange-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="font-semibold text-gray-700">
                    AI-Ready Infrastructure
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-green-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="font-semibold text-gray-700">
                    Cloud-Native Solutions
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-amber-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="font-semibold text-gray-700">
                    Enterprise Security
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-teal-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="font-semibold text-gray-700">
                    24/7 Support
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text-orange">
              Our Services
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-green-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive AI-driven infrastructure and cloud solutions
              tailored for enterprise excellence
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-orange-400 transform hover:-translate-y-2"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-xl font-bold mb-3 text-gray-800 group-hover:text-orange-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/solutions"
              className="inline-block px-8 py-4 bg-gradient-to-r from-orange-500 via-amber-500 to-green-500 text-white rounded-lg font-bold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              View All Solutions
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-orange-50 via-amber-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text-orange">
              Why Choose Us
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-green-500 mx-auto mb-6"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-orange-400"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 via-amber-500 to-green-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Infrastructure?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Let's build the future of your AI-ready infrastructure together.
            Contact us today for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-white text-orange-600 rounded-lg font-bold text-lg hover:bg-orange-50 transform hover:scale-105 transition-all duration-300 shadow-xl"
            >
              Schedule a Consultation
            </Link>
            <a
              href="tel:+919848049997"
              className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-bold text-lg hover:bg-white hover:text-orange-600 transition-all duration-300"
            >
              Call Us: +91 98480 49997
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
