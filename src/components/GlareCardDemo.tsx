import { GlareCard } from "./ui/glare-card";
import { MapPin, Mail, Clock } from "lucide-react";

export function GlareCardDemo() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-black-950 px-4">
      <div className="flex flex-col gap-6 max-w-5xl w-full">
        
{/* Address Card */}
        <GlareCard className="flex flex-col items-center justify-center p-6 w-full text-center bg-black-900/60 rounded-2xl shadow-lg" alwaysActive={true}>
          <MapPin className="text-teal-400 w-10 h-10 mb-3" />
          <h3 className="text-white font-semibold text-xl mb-2">Address</h3>
          <p className="text-black-300 text-sm leading-relaxed">
            The Government District<br />
            Ministry of Petroleum Building<br />
            5th Floor<br />
            The New Administrative Capital<br />
            Egypt
          </p>
        </GlareCard>

        {/* Row for Email + Open Hours */}
        <div className="flex flex-col md:flex-row gap-6">
          {/* Email Card */}
          <div className="w-full md:w-1/2">
            <GlareCard className="flex flex-col items-center justify-center p-6 text-center bg-black-900/60 rounded-2xl shadow-lg">
              <Mail className="text-teal-400 w-10 h-10 mb-3" />
              <h3 className="text-gray-300 font-semibold text-xl mb-2">Email</h3>
              <p className="text-black-300 text-sm leading-relaxed">
                amr@gasreg.org.eg
              </p>
            </GlareCard>
          </div>

          {/* Open Hours Card */}
          <div className="w-full md:w-1/2">
            <GlareCard className="flex flex-col items-center justify-center p-6 text-center bg-black-900/60 rounded-2xl shadow-lg">
              <Clock className="text-teal-400 w-10 h-10 mb-3" />
              <h3 className="text-gray-300 font-semibold text-xl mb-2">Open Hours</h3>
              <p className="text-black-300 text-sm leading-relaxed">
                Sun–Thr: 9am – 2:30pm
              </p>
            </GlareCard>
          </div>
        </div>
      </div>
    </div>
  );
}
