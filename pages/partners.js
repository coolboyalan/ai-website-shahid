import Head from "next/head";

export default function Partners() {
  const partners = [
    {
      name: "Oracle Cloud Infrastructure",
      category: "Cloud Platform",
      description:
        "Strategic partnership delivering enterprise-grade cloud infrastructure and AI/ML services.",
      logo: "☁️",
    },
    {
      name: "Red Hat OpenShift",
      category: "Kubernetes Platform",
      description:
        "Certified partner for enterprise Kubernetes and container orchestration solutions.",
      logo: "🔴",
    },
    {
      name: "NVIDIA",
      category: "GPU Computing",
      description:
        "GPU technology partner for AI/ML acceleration and high-performance computing.",
      logo: "🎮",
    },
    {
      name: "VMware",
      category: "Virtualization",
      description:
        "Virtualization and cloud infrastructure solutions for enterprise environments.",
      logo: "💾",
    },
    {
      name: "Microsoft Azure",
      category: "Cloud Services",
      description:
        "Multi-cloud strategy partner for hybrid and cloud-native applications.",
      logo: "🔷",
    },
    {
      name: "AWS",
      category: "Cloud Infrastructure",
      description:
        "Amazon Web Services partnership for scalable cloud computing solutions.",
      logo: "🟠",
    },
    {
      name: "Dell Technologies",
      category: "Hardware Infrastructure",
      description:
        "Enterprise servers, storage, and networking hardware solutions.",
      logo: "💻",
    },
    {
      name: "Cisco",
      category: "Networking",
      description:
        "Network infrastructure and security solutions for enterprise data centers.",
      logo: "🌐",
    },
  ];

  const certifications = [
    "Oracle Cloud Infrastructure Certified Architect",
    "Red Hat Certified Specialist in OpenShift",
    "Kubernetes Administrator (CKA)",
    "AWS Solutions Architect",
    "Microsoft Azure Solutions Architect",
    "NVIDIA Deep Learning Institute Certified",
  ];

  return (
    <>
      <Head>
        <title>Partners | I-Sys Infotech Solutions</title>
        <meta
          name="description"
          content="Our strategic technology partners including Oracle, Red Hat, NVIDIA, and leading cloud providers."
        />
      </Head>

      {/* Hero Section - Orange/Green Gradient */}
      <section className="relative bg-gradient-to-br from-orange-600 via-amber-500 to-green-500 text-white py-20">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Partners</h1>
          <p className="text-xl md:text-2xl text-orange-100 max-w-3xl mx-auto">
            Collaborating with industry leaders to deliver world-class solutions
          </p>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 gradient-text-orange">
              Technology Partners
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-green-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We partner with leading technology providers to deliver
              cutting-edge solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-orange-50 to-green-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-orange-200 hover:border-orange-400"
              >
                <div className="text-6xl mb-4">{partner.logo}</div>
                <div className="inline-block px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-xs font-semibold mb-3">
                  {partner.category}
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">
                  {partner.name}
                </h3>
                <p className="text-gray-600">{partner.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 bg-gradient-to-br from-orange-50 via-amber-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 gradient-text-green">
              Certifications & Expertise
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-green-500 via-teal-500 to-emerald-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our team holds industry-recognized certifications from leading
              technology vendors
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center space-x-4 border-l-4 border-orange-500"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-lg flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{cert}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 gradient-text-orange">
              Partnership Benefits
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-green-500 mx-auto mb-6"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🚀</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">
                Latest Technology
              </h3>
              <p className="text-gray-600">
                Access to cutting-edge tools and platforms from industry leaders
              </p>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🎓</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">
                Expert Training
              </h3>
              <p className="text-gray-600">
                Continuous training and certification from technology vendors
              </p>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-green-50 to-teal-50 rounded-xl hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🤝</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">
                Direct Support
              </h3>
              <p className="text-gray-600">
                Direct escalation paths to vendor support teams
              </p>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-teal-50 to-green-50 rounded-xl hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">💡</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">
                Innovation Access
              </h3>
              <p className="text-gray-600">
                Early access to beta programs and new features
              </p>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">💰</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">
                Cost Benefits
              </h3>
              <p className="text-gray-600">
                Competitive pricing and volume discounts for clients
              </p>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🏆</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">
                Best Practices
              </h3>
              <p className="text-gray-600">
                Implementation of vendor-recommended best practices
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 via-amber-500 to-green-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Interested in Partnership?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-orange-100">
            We're always looking to collaborate with innovative technology
            providers and system integrators.
          </p>
          <a
            href="mailto:sayeedkhan@aisysinfotech.com"
            className="inline-block px-8 py-4 bg-white text-orange-600 rounded-lg font-bold text-lg hover:bg-orange-50 transform hover:scale-105 transition-all duration-300 shadow-xl"
          >
            Contact Partnership Team
          </a>
        </div>
      </section>
    </>
  );
}
