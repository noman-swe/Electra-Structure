import React from "react";

const ContactForm = () => {
  return (
    <>
      <section className="py-20 md:py-28 bg-background-light dark:bg-background-dark">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-text-light-primary dark:text-text-dark-primary">
              Have Any Question?
            </h2>
            <p className="mt-4 text-lg">
              It is a long established fact that a reader will be distracted
              content of a page when looking.
            </p>
          </div>
          <div className="max-w-4xl mx-auto bg-surface-light dark:bg-surface-dark p-8 sm:p-12 rounded-lg shadow-lg">
            <form action="#" className="space-y-6" method="POST">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="sr-only" for="name">
                    Your Name
                  </label>
                  <input
                    className="w-full bg-background-light dark:bg-background-dark border-border-light dark:border-border-dark rounded-md py-3 px-4 focus:ring-primary focus:border-primary text-text-light-primary dark:text-text-dark-primary placeholder:text-text-light-secondary placeholder:dark:text-text-dark-secondary"
                    id="name"
                    name="name"
                    placeholder="Your Name"
                    type="text"
                  />
                </div>
                <div>
                  <label className="sr-only" for="email">
                    Your Email
                  </label>
                  <input
                    className="w-full bg-background-light dark:bg-background-dark border-border-light dark:border-border-dark rounded-md py-3 px-4 focus:ring-primary focus:border-primary text-text-light-primary dark:text-text-dark-primary placeholder:text-text-light-secondary placeholder:dark:text-text-dark-secondary"
                    id="email"
                    name="email"
                    placeholder="Your Email"
                    type="email"
                  />
                </div>
                <div>
                  <label className="sr-only" for="phone">
                    Your phone
                  </label>
                  <input
                    className="w-full bg-background-light dark:bg-background-dark border-border-light dark:border-border-dark rounded-md py-3 px-4 focus:ring-primary focus:border-primary text-text-light-primary dark:text-text-dark-primary placeholder:text-text-light-secondary placeholder:dark:text-text-dark-secondary"
                    id="phone"
                    name="phone"
                    placeholder="Your phone"
                    type="tel"
                  />
                </div>
                <div>
                  <label className="sr-only" for="subject">
                    Subject
                  </label>
                  <select
                    className="w-full bg-background-light dark:bg-background-dark border-border-light dark:border-border-dark rounded-md py-3 px-4 focus:ring-primary focus:border-primary text-text-light-secondary dark:text-text-dark-secondary"
                    id="subject"
                    name="subject"
                  >
                    <option>River Development</option>
                    <option>Local Infrastructure</option>
                    <option>Community Events</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="sr-only" for="message">
                  Message
                </label>
                <textarea
                  className="w-full bg-background-light dark:bg-background-dark border-border-light dark:border-border-dark rounded-md py-3 px-4 focus:ring-primary focus:border-primary text-text-light-primary dark:text-text-dark-primary placeholder:text-text-light-secondary placeholder:dark:text-text-dark-secondary"
                  id="message"
                  name="message"
                  placeholder="Message"
                  rows="6"
                ></textarea>
              </div>
              <div className="text-center">
                <button
                  className="bg-[linear-gradient(90deg,rgba(0,57,56,1)_30%,rgba(130,20,12,1)_50%,rgba(0,57,56,1)_70%)] text-white px-8 py-3 rounded-lg text-base font-bold shadow-lg hover:shadow-xl transition-shadow"
                  type="submit"
                >
                  Submit Now
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
      {/*  */}
      <section>
        <iframe
          allowFullScreen=""
          className="w-full h-96 border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387193.3059695952!2d-74.2598661352446!3d40.69714941926673!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1677614219453!5m2!1sen!2s"
        ></iframe>
      </section>
    </>
  );
};

export default ContactForm;
