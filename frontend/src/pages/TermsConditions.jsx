import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function TermsConditions() {
  return (
    <div className="min-h-screen bg-white text-[#1F1A1B]">
      <Navbar />

      <section className="bg-[#F8F9FA] px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-center text-4xl font-black sm:text-5xl">
            Terms & <span className="text-[#6086EC]">Conditions</span>
          </h1>

          <p className="mt-5 text-center text-gray-600">
            Please read these terms before using EasyMart.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-14">
        <div className="space-y-8">

          <div>
            <h2 className="text-2xl font-bold">
              1. Acceptance of Terms
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              By accessing or using EasyMart, you agree to follow these
              Terms & Conditions. If you do not agree with these terms,
              please do not use the platform.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              2. Account Responsibility
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              Users are responsible for providing accurate information
              when creating an account and for keeping their account
              information secure.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              3. Products and Prices
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              Product information, availability, prices, discounts, and
              other details may change from time to time. EasyMart aims
              to provide accurate product information.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              4. Orders
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              When you place an order through EasyMart, you agree to provide
              correct delivery and contact information. Orders may be
              cancelled or modified when necessary.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              5. Payments
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              Customers are responsible for completing payments using the
              available payment methods provided by EasyMart.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              6. User Conduct
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              Users must not misuse the platform, provide false information,
              attempt unauthorized access, or use EasyMart for unlawful
              activities.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              7. Changes to These Terms
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              EasyMart may update these Terms & Conditions when necessary.
              Continued use of the platform after changes means that you
              accept the updated terms.
            </p>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}

export default TermsConditions;