import React from 'react'

const Events = () => {
  return (
     <section
          className="py-24 bg-surface-light dark:bg-surface-dark relative overflow-hidden"
        >
          <div
            className="absolute -left-20 top-1/2 -translate-y-1/2 w-40 h-40 bg-secondary/5 dark:bg-secondary/10 rounded-full"
          ></div>
          <div
            className="absolute -right-20 bottom-0 w-60 h-60 bg-primary/5 dark:bg-primary/10 rounded-full"
          ></div>
          <div className="container mx-auto px-4 relative">
            <div className="grid lg:grid-cols-3 gap-12 items-center">
              <div className="lg:col-span-1">
                <p className="text-secondary font-semibold mb-2">~ Events ~</p>
                <h2
                  className="text-4xl font-bold text-text-light dark:text-text-dark"
                >
                  You Can Attend Our Upcoming Events
                </h2>
              </div>
              <div className="lg:col-span-2 grid md:grid-cols-2 gap-8">
                <div
                  className="bg-background-light dark:bg-background-dark rounded-lg shadow-md overflow-hidden"
                >
                  <img
                    alt="Protesters holding a sign"
                    className="w-full h-48 object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtG6EcMEhBTtDAHyzOPrthToVyXSLVVbTJybgF2fc01fPcflgMljRukZMER1UMBwr31fARiZPZT3UtIJYsVURCjSXalQPTztLxVAtNKGZfKu61B2bk_Fw_wZ6F2ldOj8tZ-e9eiMTEV-LAYD8gpnwBH0p3hPZ0Iv5n7I3mIJBMWbYEu1JQzRUYucRz8Ekd_HAT1Cxht7pWIbbsM-uWHtpk4hhL7O_-eAr0bZhpblr713jneg2BYaREk4y2LJVJO64p3DPpAeRaYQ"
                  />
                  <div className="p-6">
                    <p
                      className="text-xs text-muted-light dark:text-muted-dark mb-2"
                    >
                      Campaign | Politics | Vote 2024
                    </p>
                    <h3
                      className="font-bold text-lg mb-4 text-text-light dark:text-text-dark hover:text-secondary transition-colors"
                    >
                      <a href="#">Letraset Sheets Passage And Recently.</a>
                    </h3>
                    <div
                      className="flex items-center text-sm text-muted-light dark:text-muted-dark space-x-4"
                    >
                      <span>July 7, 2023</span>
                      <span className="flex items-center"
                        ><span className="material-icons-outlined text-base mr-1"
                          >visibility</span
                        >245k</span
                      >
                    </div>
                  </div>
                </div>
                <div
                  className="bg-background-light dark:bg-background-dark rounded-lg shadow-md overflow-hidden"
                >
                  <img
                    alt="Politician speaking at a podium"
                    className="w-full h-48 object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBeRfA3zOEXouE7RhGiGndn_D3shzN3gOGRrlsp9kJ2VaEJNrNiGTcd3vlro1lDHQFgRWTNgIF1P2MHYLa4yyD7Whu2_XslRHLyXWshxeDxngg82iZB4Z4ikl-Wd1gblmIuGT4MHeanowTE9NKn2oma5qc-WoG1abNxOjnLenZv_3qyNdNIRS0Wf8pLGqABmDEUiQmzD7GOAtPpb1ktubYtC-E8M5B4Vr4JT_jI0QEW7iCvsrQmf9E_eo4ecrIvU0IBjK6v6uSbdg"
                  />
                  <div className="p-6">
                    <p
                      className="text-xs text-muted-light dark:text-muted-dark mb-2"
                    >
                      Campaign | Politics | Vote 2024
                    </p>
                    <h3
                      className="font-bold text-lg mb-4 text-text-light dark:text-text-dark hover:text-secondary transition-colors"
                    >
                      <a href="#"
                        >The Best Strategically Build Your Business Earning.</a
                      >
                    </h3>
                    <div
                      className="flex items-center text-sm text-muted-light dark:text-muted-dark space-x-4"
                    >
                      <span>July 8, 2023</span>
                      <span className="flex items-center"
                        ><span className="material-icons-outlined text-base mr-1"
                          >visibility</span
                        >310k</span
                      >
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
  )
}

export default Events