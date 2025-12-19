import Head from "next/head";
import Link from "next/link";

export default function Solutions() {
  const solutions = [
    {
      title: "AI Infrastructure Consulting & Deployment",
      subtitle:
        "Designing High-Performance, Secure, and Scalable AI-Ready Platforms",
      description:
        "I-Sys Infotech Solutions delivers end-to-end AI infrastructure services covering architecture design, GPU-accelerated clusters, Kubernetes-native environments, data pipelines, and hybrid cloud integration. We help enterprises deploy powerful, future-ready platforms that support machine learning, generative AI, digital twins, large-scale analytics, and workflow automation.",
      image: "/images/14.jpg",
      features: [
        "GPU-accelerated computing clusters",
        "Kubernetes-native AI environments",
        "Data pipeline architecture",
        "Hybrid cloud integration",
        "Machine learning platforms",
        "Generative AI infrastructure",
      ],
    },
    {
      title: "Cloud & Kubernetes Modernization Services",
      subtitle:
        "Transforming Legacy Workloads into Cloud-Native, Resilient Architectures",
      description:
        "We modernize enterprise applications using Red Hat OpenShift, Oracle Kubernetes Engine (OKE), and multi-cloud ecosystems. From cluster architecture to CI/CD automation, container security, and workload migration, we ensure your applications run efficiently, reliably, and at scale.",
      image: "/images/3.jpg",
      features: [
        "Red Hat OpenShift deployment",
        "Oracle Kubernetes Engine (OKE)",
        "Multi-cloud orchestration",
        "CI/CD automation",
        "Container security",
        "DevSecOps implementation",
      ],
    },
    {
      title: "Data Center & Infrastructure Integration",
      subtitle:
        "Turnkey Deployments from Structured Cabling to High-Density Compute",
      description:
        "Our team executes complete infrastructure build-outs, including structured cabling, racks, servers, storage, networking, and precision cooling. We design and implement scalable data centers that support AI workloads, mission-critical applications, and enterprise IT operations.",
      image: "/images/4.jpg",
      features: [
        "Structured cabling systems",
        "High-density compute infrastructure",
        "Enterprise storage solutions",
        "Network architecture",
        "Precision cooling systems",
        "Power management",
      ],
    },
    {
      title: "Enterprise Cloud Migration & OCI Consulting",
      subtitle: "Secure, Seamless Migration to Oracle Cloud Infrastructure",
      description:
        "I-Sys Infotech Solutions specializes in Oracle Cloud Infrastructure, offering assessment, architecture, migration planning, and post-deployment support. From ERP/EBS modernization to AI/ML workloads, analytics, database migrations, and hybrid architectures.",
      image: "/images/5.jpg",
      features: [
        "OCI migration strategies",
        "ERP/EBS modernization",
        "Database migrations",
        "Hybrid cloud architectures",
        "Cost optimization",
        "Security & compliance",
      ],
    },
    {
      title: "AI-Driven Automation & Digital Transformation",
      subtitle: "Integrating AI, Data, and Automation to Drive Business Value",
      description:
        "We develop and integrate AI-powered automation workflows that improve operational efficiency and decision-making. From chatbot engines and RAG architectures to predictive analytics and business automation suites, our solutions help organizations unlock new value streams.",
      image: "/images/12.jpg",
      features: [
        "AI chatbot development",
        "RAG architectures",
        "Predictive analytics",
        "Business process automation",
        "AI orchestration",
        "Data governance",
      ],
    },
    {
      title: "Managed IT & Support Services",
      subtitle: "Proactive 24/7 Support Ensuring Maximum Uptime",
      description:
        "Our comprehensive managed services cover cloud operations, Kubernetes clusters, AI workloads, data center systems, storage, backups, and enterprise applications. We monitor, troubleshoot, optimize, and support your infrastructure to ensure continuity and resilience.",
      image: "/images/13.jpg",
      features: [
        "24/7 monitoring & support",
        "Cloud operations management",
        "Kubernetes cluster management",
        "Backup & disaster recovery",
        "Security management",
        "Performance optimization",
      ],
    },
    {
      title: "GPU-Accelerated AI/ML Workloads",
      subtitle: "High-Performance Computing for Complex AI Operations",
      description:
        "Powering complex workloads with advanced GPU infrastructure optimized for machine learning, deep learning, and high-performance computing applications.",
      image: "/images/5.jpg",
      features: [
        "NVIDIA GPU clusters",
        "TensorFlow & PyTorch optimization",
        "Distributed training",
        "Model deployment",
        "Performance tuning",
        "Cost-effective scaling",
      ],
    },
    {
      title: "High-Performance AI Infrastructure",
      subtitle: "Scalable Compute & GPU Acceleration",
      description:
        "Building enterprise-grade AI infrastructure with scalable compute resources and GPU acceleration for demanding AI/ML workloads.",
      image: "/images/15.jpg",
      features: [
        "Scalable compute clusters",
        "GPU acceleration",
        "High-speed networking",
        "Storage optimization",
        "Workload orchestration",
        "Resource management",
      ],
    },
  ];

  return (
    <>
      <Head>
        <title>Solutions | I-Sys Infotech Solutions</title>
        <meta
          name="description"
          content="Comprehensive AI-driven infrastructure and cloud solutions. AI Infrastructure Consulting, Cloud Modernization, Data Center Integration, and Managed Services."
        />
      </Head>

      {/* Hero Section - Orange/Green Gradient */}
      <section className="relative bg-gradient-to-br from-orange-600 via-amber-500 to-green-500 text-white py-20">
        <div className="absolute inset-0 opacity-10">
          <img
            src="/images/6.jpg"
            alt="Solutions"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Solutions</h1>
          <p className="text-xl md:text-2xl text-orange-100 max-w-3xl mx-auto">
            Comprehensive AI-Driven Infrastructure & Cloud Solutions for
            Enterprise Excellence
          </p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {solutions.map((solution, index) => (
              <div
                key={index}
                className={`grid md:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "md:flex-row-reverse" : ""}`}
              >
                <div className={index % 2 === 1 ? "md:order-2" : ""}>
                  <img
                    src={solution.image}
                    alt={solution.title}
                    className="rounded-2xl shadow-2xl w-full border-4 border-orange-200"
                  />
                </div>
                <div className={index % 2 === 1 ? "md:order-1" : ""}>
                  <div className="inline-block px-4 py-1 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-full text-sm font-semibold mb-4">
                    Solution {index + 1}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-3 text-gray-800">
                    {solution.title}
                  </h2>
                  <h3 className="text-xl text-orange-600 font-semibold mb-4">
                    {solution.subtitle}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {solution.description}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {solution.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start space-x-2">
                        <svg
                          className="w-5 h-5 text-green-600 mt-1 flex-shrink-0"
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
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 via-amber-500 to-green-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-orange-100">
            Let's discuss how our solutions can transform your infrastructure
            and accelerate your digital transformation journey.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-orange-600 rounded-lg font-bold text-lg hover:bg-orange-50 transform hover:scale-105 transition-all duration-300 shadow-xl"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </>
  );
}
