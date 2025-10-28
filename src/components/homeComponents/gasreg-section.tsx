import Image from "next/image"

export default function GasRegSection() {
  return (
    <section className="py-20 px-4 bg-[#187166]">
      <div className="container mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">

              <h2 className="sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 leading-tight text-balance">
                GasReg ensures fairness, transparency, competition, and investment.
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                The Gas Regulatory Authority (GasReg) ensures a competitive, transparent, and fair gas market in Egypt,
                protecting consumer rights and promoting investment in the sector.
              </p>
            </div>
            {/* <button
          
            className="bg-[#00a997] hover:bg-[#0d3f3a] text-white px-8 py-6 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
            LEARN MORE
            </button> */}
          </div>

          {/* Right Content */}
          <div className="space-y-4">
            {/* Pipeline Image */}
            <div className="relative h-80 lg:h-96 rounded-2xl overflow-hidden shadow-2xl">
              <Image src="https://gasreg.org/wp-content/uploads/2025/01/industry-pipeline-or-rack-transport-petrochemical-gas-and-oil-processing-factory-turbine-line-rack-of-heat-chemical-petroleum-equipment-steel-pipes-with-generative-ai-photo.jpeg" alt="Gas pipelines at sunset" fill className="object-cover" />
            </div>

            {/* Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Yellow Card */}
              <div className="bg-[#00a997] p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                    <svg className="w-7 h-7 text-gray-800" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
                    </svg>
                  </div>
                  <p className="text-gray-800 font-medium leading-snug text-balance">
                    Ensuring fair competition and investment in Egypt's gas market.
                  </p>
                </div>
              </div>

              {/* Cyan Card */}
              <div className="bg-[#0d3f3a] p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                  <p className="text-white font-medium leading-snug text-balance">
                    Transparent monitoring and regulation
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
