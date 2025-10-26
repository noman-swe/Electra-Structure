import React from "react";

const GetInvolved = () => {
  return (
    <section className="py-24 bg-background-light dark:bg-background-dark">
      <div className="w-full mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-surface-light dark:bg-surface-dark p-8 rounded-lg text-center shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="mx-auto w-20 h-20 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center mb-6">
              <span className="material-icons-outlined text-4xl text-primary">
                groups
              </span>
            </div>
            <h3 className="text-xl font-bold text-text-light dark:text-text-dark mb-2">
              BECOME A VOLUNTEER
            </h3>
            <p className="text-muted-light dark:text-muted-dark mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor.
            </p>
            <a
              className="text-primary dark:text-gray-300 font-semibold border border-primary/20 dark:border-gray-600 px-6 py-2 rounded-full hover:bg-primary hover:text-white dark:hover:bg-primary dark:hover:text-white transition-colors"
              href="#"
            >
              DETAILS
            </a>
          </div>
          <div className="bg-surface-light dark:bg-surface-dark p-8 rounded-lg text-center shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="mx-auto w-20 h-20 rounded-full bg-secondary/10 dark:bg-secondary/20 flex items-center justify-center mb-6">
              <span className="material-icons-outlined text-4xl text-secondary">
                campaign
              </span>
            </div>
            <h3 className="text-xl font-bold text-text-light dark:text-text-dark mb-2">
              OUR CAMPAIGN
            </h3>
            <p className="text-muted-light dark:text-muted-dark mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor.
            </p>
            <a
              className="text-primary dark:text-gray-300 font-semibold border border-primary/20 dark:border-gray-600 px-6 py-2 rounded-full hover:bg-primary hover:text-white dark:hover:bg-primary dark:hover:text-white transition-colors"
              href="#"
            >
              DETAILS
            </a>
          </div>
          <div className="bg-surface-light dark:bg-surface-dark p-8 rounded-lg text-center shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="mx-auto w-20 h-20 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center mb-6">
              <span className="material-icons-outlined text-4xl text-primary">
                how_to_reg
              </span>
            </div>
            <h3 className="text-xl font-bold text-text-light dark:text-text-dark mb-2">
              JOIN OUR PARTY
            </h3>
            <p className="text-muted-light dark:text-muted-dark mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor.
            </p>
            <a
              className="text-primary dark:text-gray-300 font-semibold border border-primary/20 dark:border-gray-600 px-6 py-2 rounded-full hover:bg-primary hover:text-white dark:hover:bg-primary dark:hover:text-white transition-colors"
              href="#"
            >
              DETAILS
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetInvolved;
