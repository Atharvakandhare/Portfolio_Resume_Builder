import ResumeOptimizer from '../components/tools/ResumeOptimizer';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ResumeOptimizerPage() {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-slate-950 p-4 md:p-8 transition-colors duration-300">
            <div className="max-w-4xl mx-auto mb-8">
                <Link to="/" className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    Back to Home
                </Link>
            </div>

            <div className="max-w-4xl mx-auto bg-white dark:bg-white/5 rounded-3xl shadow-xl dark:shadow-none border border-gray-100 dark:border-white/10 p-8 md:p-12">
                <ResumeOptimizer />
            </div>
        </div>
    );
}
