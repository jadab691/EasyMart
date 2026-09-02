import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white text-[#1F1A1B]">
      <Navbar />

      <section className="bg-[#F8F9FA] px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-center text-4xl font-black sm:text-5xl">
            Privacy <span className="text-[#6086EC]">Policy</span>
          </h1>

          <p className="mt-5 text-center text-gray-600">
            Your privacy and security are important to us.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-14">
        <div className="space-y-8">

          <div>
            <h2 className="text-2xl font-bold">
              1. Information We Collect
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              When you use EasyMart, we may collect information such as
              your name, email address, phone number, shipping address,
              and order information to provide our services.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              2. How We Use Your Information
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              We use your information to process orders, provide customer
              support, improve our services, communicate with you, and
              provide a better shopping experience.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              3. Information Security
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              We take reasonable steps to protect your personal information
              from unauthorized access, misuse, or disclosure.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              4. Cookies
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              EasyMart may use cookies or similar technologies to improve
              website functionality and provide a better user experience.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              5. Third-Party Services
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              Some services used by EasyMart may be provided by third-party
              platforms. We encourage users to review the privacy policies
              of those services when applicable.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              6. Contact Us
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              If you have any questions about this Privacy Policy, please
              contact us through the Contact section of EasyMart.
            </p>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}

export default PrivacyPolicy;