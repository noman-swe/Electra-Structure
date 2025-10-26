import { useState } from "react";
import { navItems } from "../utils/constantData";
// import { TextAlignJustify, X } from "lucide";

const MobileNavigationNav = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="md:hidden">
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? (
            <span class="material-symbols-outlined">close</span>
          ) : (
            <span class="material-symbols-outlined">menu</span>
          )}
        </button>
      </div>

      {isOpen && (
        <div
          className={`shadow-lg fixed left-0 right-0 top-16 z-40 md:hidden ${
            isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-background border-t border-border dark:border-secondary/40">
            {navItems?.map((item) => (
              <a
                key={item?.name}
                className="text-foreground hover:text-primary block px-3 py-2 font-medium"
                href={item?.href}
              >
                {item?.name}
              </a>
            ))}
            <div className="px-3 py-2">
              <button className="w-full font-semibold">Join Now</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MobileNavigationNav;
