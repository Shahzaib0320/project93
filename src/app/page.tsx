import Image from 'next/image'
import React from 'react'

const Home = () => {
  return (
    <div className="bg-white text-gray-900">
      {/* Hero Section */}
      <section className="bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
              Build Faster, Smarter & Beautiful Websites
            </h1>
            <p className="text-lg text-gray-700 mb-8">
              Launch your next project with cutting-edge technologies like Next.js 15 and Tailwind CSS. Fully optimized, lightning fast, and mobile-first.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-3 bg-blue-600 text-white text-lg font-semibold rounded-md hover:bg-blue-700 transition"
            >
              Get Started
            </a>
          </div>
          <div className="relative w-full h-72 md:h-96">
            <Image
              src="/product2.jpg"
              alt="Professional Web Design"
              layout="fill"
              objectFit="cover"
              className="rounded-xl shadow-2xl"
              priority
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us?</h2>
          <p className="text-gray-600 text-lg mb-12">
            We deliver high-quality, scalable and maintainable web solutions tailored to your business needs.
          </p>
          <div className="grid md:grid-cols-3 gap-10">
            <div className="p-6 border rounded-lg hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-2">⚡ Performance</h3>
              <p className="text-gray-600">
                Blazing fast websites with optimized image loading and best-in-class performance scores.
              </p>
            </div>
            <div className="p-6 border rounded-lg hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-2">🎨 Modern UI</h3>
              <p className="text-gray-600">
                Clean, responsive, and accessible design using Tailwind CSS — made to impress users.
              </p>
            </div>
            <div className="p-6 border rounded-lg hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-2">🧠 Developer Focused</h3>
              <p className="text-gray-600">
                Built with scalability and maintainability in mind using TypeScript & App Router.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
