import { usePortfolio } from '../../context/PortfolioContext';
import { Search, Globe, Image as ImageIcon } from 'lucide-react';
import { Input, TextArea } from '../ui/Input';

const SEOSettings = () => {
    const { userData, updateUserData } = usePortfolio();
    const { seo } = userData;

    const handleSeoUpdate = (field, value) => {
        updateUserData('seo', { ...seo, [field]: value });
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="glass-card p-6 rounded-2xl border-l-4 border-l-blue-500 bg-blue-500/10">
                <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-500/20 rounded-lg text-blue-400">
                        <Search size={24} />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white mb-2">SEO & Metadata</h2>
                        <p className="text-blue-200 text-sm leading-relaxed">
                            Define how your portfolio appears in Google search results and when shared on social media (Twitter, LinkedIn, etc.).
                        </p>
                    </div>
                </div>
            </div>

            <div className="space-y-6">
                <Input
                    label="Page Title"
                    value={seo?.title || ''}
                    onChange={(e) => handleSeoUpdate('title', e.target.value)}
                    placeholder="e.g., John Doe - Full Stack Developer"
                    icon={Globe}
                />
                <p className="text-xs text-gray-500 -mt-4 pl-1">Recommended length: 50-60 characters</p>

                <TextArea
                    label="Meta Description"
                    value={seo?.description || ''}
                    onChange={(e) => handleSeoUpdate('description', e.target.value)}
                    placeholder="Brief summary of your skills and experience... (150-160 characters)"
                    rows={4}
                />

                <Input
                    label="Social Preview Image URL"
                    value={seo?.image || ''}
                    onChange={(e) => handleSeoUpdate('image', e.target.value)}
                    placeholder="https://example.com/my-image.png"
                    icon={ImageIcon}
                />
            </div>

            {/* Preview Box */}
            <div className="mt-8 border-t border-white/10 pt-8">
                <h4 className="text-sm font-semibold text-gray-400 mb-4 uppercase tracking-wider">Google Search Preview</h4>
                <div className="bg-white p-5 rounded-xl max-w-2xl shadow-lg hover:shadow-xl transition-shadow cursor-default">
                    <div className="flex items-center gap-2 mb-1.5">
                        <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200">
                            <Globe size={14} className="text-slate-500" />
                        </div>
                        <div className="flex flex-col">
                            <div className="text-xs font-semibold text-slate-700">example.com</div>
                            <div className="text-[10px] text-slate-500">https://example.com/portfolio</div>
                        </div>

                    </div>
                    <div className="text-xl text-[#1a0dab] font-medium hover:underline cursor-pointer truncate font-sans">
                        {seo?.title || 'Page Title'}
                    </div>
                    <div className="text-sm text-[#4d5156] mt-1 line-clamp-2 font-sans leading-normal">
                        {seo?.description || 'Your description will appear here. It should be enticing and relevant to the content of your page to improve click-through rates.'}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SEOSettings;
