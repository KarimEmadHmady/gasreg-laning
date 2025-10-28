import Image from "next/image"

export default function LeadershipMessages() {
  return (
    <section className="py-20 px-4 md:py-28 bg-[#00a997]">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Chairman Message */}
          <div className="group">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-[#00a997] transition-all duration-300 h-full flex flex-col">
              <div className="flex items-start gap-6 mb-6 flex-wrap justify-center sm:justify-start">
                <div className="relative w-24 h-24 rounded-full overflow-hidden ring-4 ring-[#00a997] flex-shrink-0">
                  <Image
                    src="https://gasreg.org/wp-content/uploads/2025/02/Eng.-Karim-Badawy.jpeg"
                    alt="The Chairman"
                    width={96}
                    height={96}
                    className="w-full h-full object-fill"
                  />
                </div>
                <div>
                  <h3 className="sm:text-2xl font-bold text-white mb-1">A Message from</h3>
                  <p className="text-[#eee] text-lg font-semibold">The Chairman</p>
                </div>
              </div>

              <div className="flex-1">
                <p className="text-slate-300 leading-relaxed text-pretty">
                  Gas Regulatory Authority stands as one of the fundamental pillars of Egypt's ambitious vision to
                  bolster its position as a regional energy hub amidst current challenges, which we address with a
                  unified team spirit. At the forefront of our efforts is the commitment to leverage opportunities
                  within the vital gas industry.
                </p>
              </div>

              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="w-12 h-1 bg-[#00a997] rounded-full"></div><p className="text-white mt-1">The Chairman</p>
              </div>
            </div>
          </div>

          {/* CEO Message */}
          <div className="group">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-[#00a997] transition-all duration-300 h-full flex flex-col">
              <div className="flex items-start gap-6 mb-6 flex-wrap justify-center sm:justify-start">
                <div className="relative w-24 h-24 rounded-full overflow-hidden ring-4 ring-[#00a997] flex-shrink-0">
                  <Image
                    src="https://gasreg.org/wp-content/uploads/2025/02/Eng.-M.-Aziz.png"
                    alt="The CEO"
                    width={96}
                    height={96}
                    className="w-full h-full object-fill"
                  />
                </div>
                <div>
                  <h3 className="sm:text-2xl font-bold text-white mb-1">CEO Message</h3>
                  <p className="text-[#eee] text-lg font-semibold">Chief Executive Officer</p>
                </div>
              </div>

              <div className="flex-1">
                <p className="text-slate-300 leading-relaxed text-pretty">
                  Since its inception, the Authority has focused on preparing the market, its entities, and all
                  transactions and practices related to its activities to align with the Authority's goals and strategy
                  towards the gradual opening of the market to competitiveness. This is the cornerstone of the Ministry
                  of Petroleum's and Egypt's vision to transform into a regional energy trading hub.
                </p>
              </div>

              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="w-12 h-1 bg-[#00a997] rounded-full"></div><p className="text-white mt-1">CEO</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
