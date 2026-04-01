const WorkProcess = () => {
  return (
    
  <div className="worksection mt-20">
      <div className="section-title text-center ">
          <h2 className="title-text font-bold text-3xl ">
            Get Started in 3 Steps
          </h2>
          <p className="section-summary">Start using premium digital tools in minutes, not hours.</p>
      </div>

      <div className="work-crd-wrappar flex justify-center gap-6  mt-7">
          <div className="flex items-center justify-center  bg-gray-100">

              <div className="relative bg-gray-200 rounded-2xl p-10 w-[350px] text-center shadow-sm">

                  {/* Top Right Badge */}
                  <div className="absolute top-4 right-4 bg-purple-600 text-white text-sm font-semibold w-10 h-10 flex items-center justify-center rounded-full">
                      01
                  </div>

                  {/* Icon Circle */}
                  <div className="flex items-center justify-center mb-6">
                      <div className="w-24 h-24 bg-purple-200 rounded-full flex items-center justify-center">

                          {/* User Icon (SVG) */}
                          <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                              <circle cx="12" cy="8" r="4" />
                              <path d="M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
                          </svg>

                      </div>
                  </div>


                  <h2 className="text-2xl font-bold text-gray-800 mb-3">
            Create Account
          </h2>

                  <p className="text-gray-600 text-sm">
                      Sign up for free in seconds. No credit card required to get started.
                  </p>

              </div>
          </div>
          <div className="flex items-center justify-center  bg-gray-100">

              <div className="relative bg-gray-200 rounded-2xl p-10 w-[350px] text-center shadow-sm">

                  <div className="absolute top-4 right-4 bg-purple-600 text-white text-sm font-semibold w-10 h-10 flex items-center justify-center rounded-full">
                      02
                  </div>

                  <div className="flex items-center justify-center mb-6">
                      <div className="w-24 h-24 bg-purple-200 rounded-full flex items-center justify-center">

                          <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                              <circle cx="12" cy="8" r="4" />
                              <path d="M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
                          </svg>

                      </div>
                  </div>

                  <h2 className="text-2xl font-bold text-gray-800 mb-3">
            Choose Products
          </h2>

                  <p className="text-gray-600 text-sm">
                      Browse our catalog and select the toolsthat fit your needs.
                  </p>

              </div>
          </div>
          <div className="flex items-center justify-center  bg-gray-100">

              <div className="relative bg-gray-200 rounded-2xl p-10 w-[350px] text-center shadow-sm">


                  <div className="absolute top-4 right-4 bg-purple-600 text-white text-sm font-semibold w-10 h-10 flex items-center justify-center rounded-full">
                      03
                  </div>


                  <div className="flex items-center justify-center mb-6">
                      <div className="w-24 h-24 bg-purple-200 rounded-full flex items-center justify-center">


                          <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                              <circle cx="12" cy="8" r="4" />
                              <path d="M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
                          </svg>

                      </div>
                  </div>

                  <h2 className="text-2xl font-bold text-gray-800 mb-3">
          Start Creating
          </h2> {/* Description */}
                  <p className="text-gray-600 text-sm">
                      Download and start using your premium tools immediately.
                  </p>

              </div>
          </div>

      </div>
  </div>
  );
};

export default WorkProcess;