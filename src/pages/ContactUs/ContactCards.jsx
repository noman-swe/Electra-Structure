import React from "react";
import { contactData } from "../../utils/constantData";

const ContactCards = () => {
  return (
    <section className="py-20 md:py-28 bg-surface-light dark:bg-surface-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {contactData.map((item) => (
            <div
              key={item?.id}
              className="bg-background-light dark:bg-background-dark p-8 rounded-lg shadow-lg text-center"
            >
              <div className="flex items-center justify-center h-20 w-20 rounded-full bg-gray-100 dark:bg-gray-700 mx-auto mb-6">
                <span className="material-icons-outlined text-3xl text-primary">
                  {item?.icon}
                </span>
              </div>
              <h3 className="text-xl font-bold font-display mb-2 text-text-light-primary dark:text-text-dark-primary">
                {item?.title}
              </h3>
              {item?.lines.map((line, index) => (
                <p key={index}>{line}</p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactCards;
