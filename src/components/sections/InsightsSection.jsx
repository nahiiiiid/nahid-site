import { BookOpen } from "lucide-react";
import { insightsText } from "../../data/portfolioData";

const InsightsSection = () => (
  <div className="p-6 md:p-10 dark:bg-gray-900 bg-white rounded-xl shadow-lg border dark:border-gray-800 border-gray-200 min-h-[70vh]">
    <h2 className="text-3xl font-bold mb-6 dark:text-blue-400 text-blue-600 border-b pb-2 dark:border-gray-700 border-gray-200">
      <BookOpen className="inline-block mr-2" size={24} />
      Full Profile Insights (Text Mode)
    </h2>
    <div
      className="prose dark:prose-invert max-w-none text-base leading-relaxed dark:text-gray-300 text-gray-700"
      dangerouslySetInnerHTML={{ __html: insightsText.replace(/\n/g, '<br>') }}
    />
  </div>
);

export default InsightsSection;
