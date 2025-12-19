
import Navbar from './Navbar'
import Footer from './Footer'
import WhatsAppButton from './WhatsAppButton'
import Head from 'next/head'

export default function Layout({ children }) {
  return (
    <>
      <Head>
        <title>I-Sys Infotech Solutions | AI Infrastructure Consulting & End-to-End IT Solutions</title>
        <meta name="description" content="End-to-End AI Infrastructure Consulting, Integration & Managed Services. Accelerating Digital Transformation through Secure, Scalable, and High-Performance AI-Ready Infrastructure." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </>
  )
}
