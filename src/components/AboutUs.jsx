import React from "react";

const AboutUs = () => {
  return (
    <section className="py-24 bg-surface-light dark:bg-surface-dark">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <img
              alt="A smiling woman holding a small American flag at a voting location"
              className="rounded-lg shadow-xl w-full"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdYX561hq6AdOgXRt1-5Ii4_hF9D6uSbYujbdIpsJziM3aDG-bsZS-lpR6sEAenPbNGrzxQEynScecPpIdcXQYpLZc_5XI2XEn6SVwmmjg7yWGsiMAgYqY6YP1V4aZyHEeWi5FHOv0mkdqNWXGObxkSSwfcuR_FjSWVT3Ab1qWHHticNviWmb1XxaHFTZmq-Gi96Bh_X6BLvv1LHtLSOFX3HGKB4YDOJFilefJaUkQtQLAA28HyjHJ7AYp5M5Tr0Y6aOtNQjHqQw"
            />
          </div>
          <div>
            <p className="text-secondary font-semibold mb-2">~ About Us ~</p>
            <h2 className="text-4xl font-bold text-text-light dark:text-text-dark mb-6">
              We Can Make Our New History Together!
            </h2>
            <p className="text-muted-light dark:text-muted-dark mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Pellentesque vulputate dui nec nunc feugiat, quis posuere magna
              eleifend. Mauris blandit eleifend erat, eu vulputate ipsum aliquet
              vitae. Sed at commodo quam.
            </p>
            <p className="text-muted-light dark:text-muted-dark mb-8">
              Vivamus vel ex quis ex ultrices posuere. Suspendisse potenti. Nam
              non mi id eros consequat aliquet. Aliquam erat volutpat.
            </p>
            <div className="flex space-x-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center shrink-0">
                  <span className="material-icons-outlined text-primary">
                    verified_user
                  </span>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-text-light dark:text-text-dark">
                    OUR CAMPAIGN
                  </h4>
                  <p className="text-muted-light dark:text-muted-dark text-sm">
                    Standard dummy text ever since the industry.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center shrink-0">
                  <span className="material-icons-outlined text-primary">
                    groups
                  </span>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-text-light dark:text-text-dark">
                    BECOME A VOLUNTEER
                  </h4>
                  <p className="text-muted-light dark:text-muted-dark text-sm">
                    Standard dummy text ever since the industry.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
