import { 
  Package,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { modulesData } from "../data/modulesData";

export function ModulesSection() {
  const [showAll, setShowAll] = useState(false);

  const displayedModules = showAll ? modulesData : modulesData.slice(0, 8);

  return (
    <section id="modules" className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#325eae]/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#5fb376]/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <div className="inline-flex items-center bg-gradient-to-r from-[#325eae]/10 to-[#5fb376]/10 text-[#325eae] px-4 py-2 rounded-full mb-4 sm:mb-6">
            <Package className="w-4 h-4 mr-2" />
            <span className="text-xs sm:text-sm font-semibold">Complete Solution</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-6 bg-gradient-to-r from-[#325eae] to-[#5fb376] bg-clip-text text-transparent px-4">
            All Modules You Need
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            From education to hospitality, fitness to logistics — we've got every industry covered with specialized modules
          </p>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {displayedModules.map((module, index) => {
            const ModuleIcon = module.icon;
            // Create border color from gradient
            const getBorderColor = (gradient: string) => {
              if (gradient.includes('325eae')) return 'border-[#325eae]/40';
              if (gradient.includes('5fb376')) return 'border-[#5fb376]/40';
              if (gradient.includes('ef4444')) return 'border-[#ef4444]/40';
              if (gradient.includes('f59e0b')) return 'border-[#f59e0b]/40';
              if (gradient.includes('8b5cf6')) return 'border-[#8b5cf6]/40';
              if (gradient.includes('ec4899')) return 'border-[#ec4899]/40';
              if (gradient.includes('06b6d4')) return 'border-[#06b6d4]/40';
              return 'border-gray-300/40';
            };
            
            return (
              <Link
                key={index}
                to={`/module/${module.id}`}
                className={`group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 ${getBorderColor(module.color)} hover:border-opacity-70 overflow-hidden cursor-pointer`}
              >
                {/* Animated background glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${module.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                <div className={`absolute -top-12 -right-12 w-32 h-32 bg-gradient-to-br ${module.color} opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity duration-500`}></div>
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${module.color} mb-4 shadow-md group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                    <ModuleIcon className="w-6 h-6 text-white" />
                  </div>

                  {/* Module Name */}
                  <h3 className="text-sm font-bold text-gray-800 group-hover:text-gray-900 transition-colors duration-300 leading-tight">
                    {module.name}
                  </h3>
                </div>

                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </Link>
            );
          })}
        </div>

        {/* More Modules Button */}
        {!showAll && (
          <div className="mt-8 sm:mt-12 text-center px-4">
            <button 
              onClick={() => setShowAll(true)}
              className="w-full sm:w-auto group inline-flex items-center justify-center gap-3 bg-gradient-to-r from-[#325eae] to-[#5fb376] text-white px-8 sm:px-10 py-4 sm:py-5 rounded-2xl hover:shadow-2xl hover:shadow-[#325eae]/30 transition-all transform hover:scale-105 font-semibold text-base sm:text-lg"
            >
              <span>View All {modulesData.length} Modules</span>
              <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
            </button>
          </div>
        )}

        {/* Show Less Button */}
        {showAll && (
          <div className="mt-8 sm:mt-12 text-center px-4">
            <button 
              onClick={() => setShowAll(false)}
              className="w-full sm:w-auto group inline-flex items-center justify-center gap-3 border-2 border-[#325eae] text-[#325eae] px-8 sm:px-10 py-4 sm:py-5 rounded-2xl hover:bg-[#325eae]/5 transition-all font-semibold text-base sm:text-lg"
            >
              <span>Show Less</span>
              <ChevronUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        )}

        {/* Bottom Info */}
        <div className="mt-12 sm:mt-16 text-center bg-gradient-to-r from-[#325eae]/5 to-[#5fb376]/5 rounded-2xl sm:rounded-3xl p-8 sm:p-10 border border-[#325eae]/10">
          <h3 className="text-xl sm:text-2xl mb-3 sm:mb-4 text-gray-900">
            Need a Custom Module?
          </h3>
          <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 max-w-2xl mx-auto px-4">
            Don't see your industry? We build custom modules tailored to your unique business needs.
          </p>
          <button className="w-full sm:w-auto bg-gradient-to-r from-[#325eae] to-[#5fb376] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl hover:shadow-2xl transition-all transform hover:scale-105 font-semibold text-sm sm:text-base">
            Request Custom Module
          </button>
        </div>
      </div>
    </section>
  );
}