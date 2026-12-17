// @ts-nocheck
import { Shield, Users, Zap } from "lucide-react";

export function TrustIndicators() {
  return (
    <div className="bg-linear-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white text-center">
      <h3 className="text-3xl font-bold mb-8">
        🛡️ Your Professional Website is Protected
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex flex-col items-center">
          <Shield size={48} className="mb-4 text-blue-200" />
          <h4 className="font-bold mb-2">Secure Hosting</h4>
          <p className="text-blue-100 text-sm">SSL encrypted, fast loading</p>
        </div>

        <div className="flex flex-col items-center">
          <Users size={48} className="mb-4 text-blue-200" />
          <h4 className="font-bold mb-2">Real Support</h4>
          <p className="text-blue-100 text-sm">Human support, not bots</p>
        </div>

        <div className="flex flex-col items-center">
          <Zap size={48} className="mb-4 text-blue-200" />
          <h4 className="font-bold mb-2">Always Updated</h4>
          <p className="text-blue-100 text-sm">New features added monthly</p>
        </div>
      </div>

      <div className="mt-8 text-blue-200 text-sm">
        💎 Free professional business websites — set up in 5 minutes
      </div>
    </div>
  );
}
