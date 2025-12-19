import Head from "next/head";

export default function News() {
  const newsArticles = [
    {
      title:
        "I-Sys Infotech Solutions Launches Advanced AI Infrastructure Consulting Services",
      date: "December 15, 2024",
      category: "Company News",
      excerpt:
        "Expanding our portfolio with cutting-edge AI infrastructure solutions to help enterprises accelerate their digital transformation journey.",
      image: "/images/14.jpg",
    },
    {
      title:
        "Successfully Deployed GPU-Accelerated AI Cluster for Enterprise Client",
      date: "December 10, 2024",
      category: "Project Milestone",
      excerpt:
        "Completed deployment of high-performance AI/ML infrastructure supporting complex deep learning workloads with 99.9% uptime SLA.",
      image: "/images/5.jpg",
    },
    {
      title: "New Partnership with Oracle Cloud Infrastructure",
      date: "December 5, 2024",
      category: "Partnership",
      excerpt:
        "Strengthening our cloud capabilities with Oracle OCI partnership to deliver enhanced enterprise cloud solutions.",
      image: "/images/3.jpg",
    },
    {
      title: "Multi-Cloud Kubernetes Platform Goes Live",
      date: "November 28, 2024",
      category: "Technology",
      excerpt:
        "Deployed enterprise-grade Kubernetes orchestration platform across multiple cloud providers ensuring high availability and scalability.",
      image: "/images/3.jpg",
    },
    {
      title: "Data Center Modernization Project Completed",
      date: "November 20, 2024",
      category: "Project Milestone",
      excerpt:
        "Successfully modernized legacy data center infrastructure with AI-ready architecture supporting next-generation workloads.",
      image: "/images/4.jpg",
    },
    {
      title: "AI-Driven Automation Framework Released",
      date: "November 15, 2024",
      category: "Technology",
      excerpt:
        "Launched proprietary AI automation framework helping enterprises streamline operations and reduce manual intervention.",
      image: "/images/12.jpg",
    },
  ];

  const upcomingEvents = [
    {
      title: "AI Infrastructure Summit 2025",
      date: "January 20-22, 2025",
      location: "Hyderabad, India",
      type: "Conference",
    },
    {
      title: "Cloud Native Workshop Series",
      date: "February 5, 2025",
      location: "Virtual Event",
      type: "Workshop",
    },
    {
      title: "Kubernetes Best Practices Webinar",
      date: "February 15, 2025",
      location: "Online",
      type: "Webinar",
    },
  ];

  return (
    <>
      <Head>
        <title>News & Updates | I-Sys Infotech Solutions</title>
        <meta
          name="description"
          content="Latest news, updates, and announcements from I-Sys Infotech Solutions. Stay informed about our projects, partnerships, and technology innovations."
        />
      </Head>

      {/* Hero Section - Orange/Green Gradient */}
      <section className="relative bg-gradient-to-br from-orange-600 via-amber-500 to-green-500 text-white py-20">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            News & Updates
          </h1>
          <p className="text-xl md:text-2xl text-orange-100 max-w-3xl mx-auto">
            Stay informed about our latest projects, partnerships, and
            technology innovations
          </p>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 gradient-text-orange">
              Latest News
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-green-500 mx-auto mb-6"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsArticles.map((article, index) => (
              <article
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group transform hover:-translate-y-2 border-t-4 border-orange-500"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-block px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-xs font-semibold">
                      {article.category}
                    </span>
                    <span className="text-sm text-gray-500">
                      {article.date}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-800 group-hover:text-orange-600 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {article.excerpt}
                  </p>
                  <button className="mt-4 text-orange-600 font-semibold hover:text-orange-700 transition-colors flex items-center group">
                    Read More
                    <svg
                      className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 gradient-text-green">
              Upcoming Events
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-green-500 via-teal-500 to-emerald-500 mx-auto mb-6"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {upcomingEvents.map((event, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-orange-50 via-amber-50 to-green-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-orange-200 hover:border-orange-400 transform hover:-translate-y-2"
              >
                <div className="inline-block px-3 py-1 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-full text-xs font-semibold mb-4">
                  {event.type}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-800">
                  {event.title}
                </h3>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600">
                    <svg
                      className="w-5 h-5 mr-2 text-orange-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <svg
                      className="w-5 h-5 mr-2 text-green-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <span>{event.location}</span>
                  </div>
                </div>
                <button className="w-full px-6 py-3 bg-gradient-to-r from-orange-500 via-amber-500 to-green-500 text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                  Register Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-20 bg-gradient-to-br from-orange-50 via-amber-50 to-green-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4 gradient-text-orange">
            Stay Updated
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-green-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 mb-8">
            Subscribe to our newsletter to receive the latest updates, news, and
            insights directly in your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-6 py-4 rounded-lg border-2 border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-gradient-to-r from-orange-500 via-amber-500 to-green-500 text-white rounded-lg font-bold hover:shadow-xl transform hover:scale-105 transition-all duration-300 whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 via-amber-500 to-green-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Have a Story to Share?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-orange-100">
            We'd love to hear about your experience with our solutions or
            discuss potential collaboration opportunities.
          </p>
          <a
            href="mailto:sayeedkhan@aisysinfotech.com"
            className="inline-block px-8 py-4 bg-white text-orange-600 rounded-lg font-bold text-lg hover:bg-orange-50 transform hover:scale-105 transition-all duration-300 shadow-xl"
          >
            Contact Us
          </a>
        </div>
      </section>
    </>
  );
}
