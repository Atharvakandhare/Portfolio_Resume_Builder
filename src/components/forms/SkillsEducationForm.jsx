import { usePortfolio } from '../../context/PortfolioContext';
import { Plus, Trash2, GraduationCap, Sparkles } from 'lucide-react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

export default function SkillsEducationForm() {
    const { userData, addSkill, updateSkill, removeSkill, addItem, updateItem, removeItem } = usePortfolio();

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Skills Section */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-xl font-bold font-heading">Skills</h3>
                        <p className="text-gray-400 text-sm">Validates your expertise.</p>
                    </div>
                </div>

                <div className="flex flex-wrap gap-3 p-4 border border-white/10 rounded-2xl bg-white/5">
                    {userData.skills.map((skill, idx) => (
                        <div key={idx} className="relative group">
                            <input
                                type="text"
                                value={skill}
                                onChange={(e) => updateSkill(idx, e.target.value)}
                                className="w-32 bg-black/20 border border-white/10 text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2.5 transition-all text-center placeholder:text-gray-600"
                                placeholder="Skill..."
                            />
                            <button
                                onClick={() => removeSkill(idx)}
                                className="absolute -top-1.5 -right-1.5 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110"
                            >
                                <Trash2 className="w-3 h-3" />
                            </button>
                        </div>
                    ))}
                    <Button
                        onClick={() => addSkill('')}
                        variant="ghost"
                        size="sm"
                        className="border border-dashed border-white/20 hover:border-white/50 text-gray-400 hover:text-white"
                        icon={Plus}
                    >
                        Add
                    </Button>
                </div>
            </div>

            {/* Education Section */}
            <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h3 className="text-xl font-bold font-heading">Education</h3>
                        <p className="text-gray-400 text-sm">Your academic background.</p>
                    </div>
                    <Button
                        onClick={() => addItem('education', { institution: '', degree: '', startDate: '', endDate: '', score: '' })}
                        size="sm"
                        icon={Plus}
                    >
                        Add Education
                    </Button>
                </div>

                <div className="grid gap-6">
                    {userData.education.map((edu, index) => (
                        <Card key={edu.id} className="relative group">
                            <div className="absolute top-4 right-4 z-10">
                                <button
                                    onClick={() => removeItem('education', edu.id)}
                                    className="p-2 text-gray-500 hover:text-red-400 hover:bg-white/5 rounded-full transition-colors"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>

                            <div className="flex items-center gap-2 mb-6">
                                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-300">
                                    <GraduationCap className="w-4 h-4" />
                                </span>
                                <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
                                    Education Details
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Input
                                    label="Institution / School"
                                    value={edu.institution}
                                    onChange={e => updateItem('education', edu.id, 'institution', e.target.value)}
                                    placeholder="Stanford University"
                                />
                                <Input
                                    label="Degree / Certificate"
                                    value={edu.degree}
                                    onChange={e => updateItem('education', edu.id, 'degree', e.target.value)}
                                    placeholder="B.Sc. Computer Science"
                                />

                                <Input
                                    label="Start Date"
                                    type="month"
                                    value={edu.startDate}
                                    onChange={e => updateItem('education', edu.id, 'startDate', e.target.value)}
                                />
                                <Input
                                    label="End Date"
                                    type="month"
                                    value={edu.endDate}
                                    onChange={e => updateItem('education', edu.id, 'endDate', e.target.value)}
                                />

                                <Input
                                    label="Grade / GPA"
                                    value={edu.score}
                                    onChange={e => updateItem('education', edu.id, 'score', e.target.value)}
                                    placeholder="3.8/4.0 or Grade A"
                                    className="md:col-span-2"
                                />
                            </div>
                        </Card>
                    ))}
                </div>

                {userData.education.length === 0 && (
                    <div className="text-center py-8 border border-dashed border-white/10 rounded-2xl bg-white/5">
                        <p className="text-gray-400 text-sm">No education history added.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
