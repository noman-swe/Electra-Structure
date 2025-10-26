import React from "react";
import { navItems } from "../utils/constantData";
import MobileNavigationNav from "./MobileNavigationNav";

const Navbar = () => {
  return (
    <header className=" top-0 left-0 right-0 z-30">
      <div className="bg-primary/90 text-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-2 text-sm">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <span className="material-icons-outlined text-base">call</span>
                <span>+0 123 456 7890</span>
              </div>
              <div className="hidden md:flex items-center space-x-2">
                <span className="material-icons-outlined text-base">email</span>
                <span>demomail@gmail.com</span>
              </div>
              <div className="hidden lg:flex items-center space-x-2">
                <span className="material-icons-outlined text-base">
                  location_on
                </span>
                <span>12 Street, Any Avenue</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span>Follow Us on:</span>
              <a className="hover:text-secondary transition-colors" href="#">
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.494v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.323-1.325z"></path>
                </svg>
              </a>
              <a className="hover:text-secondary transition-colors" href="#">
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616v.064c0 2.296 1.634 4.208 3.801 4.649-.624.169-1.282.217-1.946.188.599 1.884 2.336 3.256 4.403 3.292-1.758 1.379-3.929 2.162-6.22 2.078 2.228 1.446 4.903 2.288 7.78 2.288 9.258 0 14.364-7.564 14.004-14.634.99-.711 1.848-1.603 2.532-2.628z"></path>
                </svg>
              </a>
              <a className="hover:text-secondary transition-colors" href="#">
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664-4.771 4.919-4.919 1.266.058 1.644.07 4.85.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98-1.281-.059-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.441-.645 1.441-1.44-.645-1.44-1.441-1.44z"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
      <nav className="bg-primary/90 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <a className="flex items-center space-x-2" href="#">
              <span className="material-icons-outlined text-4xl text-secondary">
                how_to_vote
              </span>
              <span className="text-3xl font-bold text-white">Election</span>
            </a>

            <div className="hidden lg:flex items-center space-x-8 text-white">
              {navItems?.map((item) => (
                <a
                  key={item?.name}
                  className="hover:text-secondary font-medium transition-colors"
                  href={item?.href}
                >
                  {item?.name}
                </a>
              ))}
            </div>
            <div className="flex items-center space-x-4">
              <a
                className="gradient-button text-white px-6 py-3 rounded font-semibold  transition-colors"
                href="#"
              >
                MAKE DONATION
              </a>
            </div>
            {/* <div className="md:hidden">
              <MobileNavigationNav />
            </div> */}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
