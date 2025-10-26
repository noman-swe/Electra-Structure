import React from "react";

const Donate = () => {
  return (
    <section className="py-24 contribute-bg">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="hidden lg:block">
            <img
              alt="Diverse group of smiling people"
              className="rounded-lg shadow-xl"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgCkBVg70bWzWbaguAfU3e9BsOXbBWq62gVYRpMotG9g67cJ1Qv98ch4AvoIMVtPCG_mlrr7RfvjQz39MWc3ZvSJmS-9orDkeOIC0vuj_BLxbbPRGTY9Z_277OjQbCAdmwQt-qj2LmgYABVxPa5MMLr0ELDHy5EJclb8rc7wch0xE2a6JJWY-8hY9oUQouWeR4vW9rdtxQ4mMS-ct87s0FhdMqAOuDHbpyvGaT-l8KAwLwPUPW_GPORVJAR4yYmwrsFYmYEEBq2w"
            />
          </div>
          <div className="bg-background-light dark:bg-surface-dark p-10 rounded-lg shadow-2xl">
            <p className="text-secondary font-semibold mb-2">
              ~ Donate Today ~
            </p>
            <h2 className="text-3xl font-bold text-text-light dark:text-text-dark mb-6">
              You Can Contribute Our Last Campaign
            </h2>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 mb-4">
              <div
                className="bg-secondary h-2.5 rounded-full"
                style={{ width: "75%" }}
              ></div>
            </div>
            <div className="flex justify-between text-sm text-muted-light dark:text-muted-dark mb-8">
              <span>Goal: $50,000</span>
              <span>Raised: $37,500</span>
            </div>
            <a
              className="w-full text-center bg-primary text-white py-3 rounded font-semibold hover:bg-opacity-90 transition-colors"
              href="#"
            >
              DONATE NOW
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Donate;
