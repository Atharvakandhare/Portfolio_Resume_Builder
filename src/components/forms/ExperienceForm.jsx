import { usePortfolio } from '../../context/PortfolioContext';
import { Plus, Trash2, Briefcase, Sparkles } from 'lucide-react';
import { Input, TextArea } from '../ui/Input';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

export default function ExperienceForm() {
    const { userData, addItem, updateItem, removeItem } = usePortfolio();

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-xl font-bold font-heading">Experience</h3>
                    <p className="text-gray-400 text-sm">Your professional journey.</p>
                </div>
                <Button
                    onClick={() => addItem('experience', { company: '', role: '', startDate: '', endDate: '', current: false, description: '' })}
                    size="sm"
                    icon={Plus}
                >
                    Add Experience
                </Button>
            </div>

            <div className="grid gap-6">
                {userData.experience.map((exp, index) => (
                    <Card key={exp.id} className="relative group">
                        <div className="absolute top-4 right-4 z-10">
                            <button
                                onClick={() => removeItem('experience', exp.id)}
                                className="p-2 text-gray-500 hover:text-red-400 hover:bg-white/5 rounded-full transition-colors"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="flex items-center gap-2 mb-6">
                            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-300">
                                <Briefcase className="w-4 h-4" />
                            </span>
                            <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
                                Role Details
                            </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input
                                label="Company Name"
                                value={exp.company}
                                onChange={e => updateItem('experience', exp.id, 'company', e.target.value)}
                                placeholder="Google"
                            />
                            <Input
                                label="Role / Title"
                                value={exp.role}
                                onChange={e => updateItem('experience', exp.id, 'role', e.target.value)}
                                placeholder="Senior Software Engineer"
                            />

                            <Input
                                label="Start Date"
                                type="month"
                                value={exp.startDate}
                                onChange={e => updateItem('experience', exp.id, 'startDate', e.target.value)}
                            />

                            <div className="space-y-2">
                                <Input
                                    label="End Date"
                                    type="month"
                                    value={exp.endDate}
                                    onChange={e => updateItem('experience', exp.id, 'endDate', e.target.value)}
                                    disabled={exp.current}
                                    className={exp.current ? "opacity-50 cursor-not-allowed" : ""}
                                />
                                <div className="flex items-center pt-1">
                                    <label className="flex items-center cursor-pointer group/check">
                                        <div className="relative">
                                            <input
                                                type="checkbox"
                                                className="peer sr-only"
                                                checked={exp.current || false}
                                                onChange={e => {
                                                    updateItem('experience', exp.id, 'current', e.target.checked);
                                                    if (e.target.checked) updateItem('experience', exp.id, 'endDate', '');
                                                }}
                                            />
                                            <div className="w-5 h-5 border-2 border-white/20 rounded-md peer-checked:bg-indigo-500 peer-checked:border-indigo-500 transition-colors"></div>
                                            <svg className="absolute w-3 h-3 text-white top-1 left-1 opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M13.3334 4L6.00008 11.3333L2.66675 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                        <span className="ml-3 text-sm text-gray-400 group-hover/check:text-gray-300 transition-colors select-none">I currently work here</span>
                                    </label>
                                </div>
                            </div>

                            <div className="md:col-span-2 space-y-2">
                                <div className="flex justify-between items-end">
                                    <label className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 ml-1">
                                        Description / Achievements
                                    </label>
                                    <button
                                        onClick={async () => {
                                            if (!exp.role || !exp.company) {
                                                alert("Please enter a Role and Company first.");
                                                return;
                                            }
                                            // Simple loading state could be added here
                                            const originalText = exp.description;
                                            updateItem('experience', exp.id, 'description', "✨ Generating professional achievements...");

                                            try {
                                                const { enhanceExperience } = await import('../../utils/puterAI');
                                                const enhanced = await enhanceExperience(exp.role, exp.company, originalText);
                                                updateItem('experience', exp.id, 'description', enhanced);
                                            } catch (err) {
                                                alert("Failed to generating content.");
                                                updateItem('experience', exp.id, 'description', originalText);
                                            }
                                        }}
                                        className="text-xs flex items-center gap-1 text-indigo-500 hover:text-indigo-600 font-medium transition-colors"
                                    >
                                        <Sparkles className="w-3 h-3" />
                                        Enhance with AI
                                    </button>
                                </div>
                                <TextArea
                                    rows={5}
                                    value={exp.description}
                                    onChange={e => updateItem('experience', exp.id, 'description', e.target.value)}
                                    placeholder="• Led a team of 5 engineers to launch..."
                                />
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {userData.experience.length === 0 && (
                <div className="text-center py-8 border border-dashed border-white/10 rounded-2xl bg-white/5">
                    <p className="text-gray-400 text-sm">No professional experience added.</p>
                </div>
            )}
        </div>
    );
}
