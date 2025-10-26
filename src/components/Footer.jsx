import React from "react";

const Footer = () => {
  return (
    <footer className="relative text-gray-300">
      <div className="absolute inset-0 bg-primary/90 footer-bg"></div>
      <div className="relative container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <a className="flex items-center space-x-2 mb-4" href="#">
              <span className="material-icons-outlined text-4xl text-secondary">
                how_to_vote
              </span>
              <span className="text-3xl font-bold text-white">Election</span>
            </a>
            <p className="text-sm text-gray-400 mb-4">
              Lorem ipsum has been the industry's standard dummy text ever since
              the scrambled it to make scrambled it to make.
            </p>
          </div>
          <div>
            <h4 className="text-xl font-bold text-white mb-4">QUICK LINKS</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a className="hover:text-white transition-colors" href="#">
                  Home
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href="#">
                  About Us
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href="#">
                  Blog Post
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href="#">
                  Events
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-bold text-white mb-4">CONTACT US</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start space-x-3">
                <span className="material-icons-outlined mt-1 text-secondary">
                  location_on
                </span>
                <span>ABC, Barson Town 23/00, New City, M 000 000</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="material-icons-outlined mt-1 text-secondary">
                  call
                </span>
                <span>
                  + 0 123 123 456 789
                  <br />+ 0 123 123 456 789
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="material-icons-outlined mt-1 text-secondary">
                  email
                </span>
                <span>demomail@gmail.com</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-bold text-white mb-4">NEWSLETTER</h4>
            <p className="text-sm text-gray-400 mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
            <form className="flex">
              <input
                className="w-full bg-white/10 border-0 rounded-l focus:ring-secondary text-white placeholder-gray-400"
                placeholder="Email Address"
                type="email"
              />
              <button className="bg-secondary p-3 rounded-r hover:bg-red-700 transition-colors">
                <span className="material-icons-outlined text-white">send</span>
              </button>
            </form>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-12 pt-6 text-center text-sm text-gray-400">
          <p>
            Copyright © 2023
            <a className="text-white hover:text-secondary" href="#">
              Election
            </a>
            . All Rights Reserved
          </p>
        </div>
      </div>
      <button className="fixed bottom-6 right-6 w-12 h-12 bg-secondary text-white rounded-full flex items-center justify-center shadow-lg hover:bg-red-700 transition-colors">
        <span className="material-icons-outlined">add</span>
      </button>
    </footer>
  );
};

export default Footer;
