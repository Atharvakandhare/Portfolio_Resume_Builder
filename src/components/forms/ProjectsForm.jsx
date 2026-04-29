import { usePortfolio } from '../../context/PortfolioContext';
import { Plus, Trash2, Camera, ExternalLink, Code2 } from 'lucide-react';
import AIWriter from '../ui/AIWriter';
import { Input, TextArea } from '../ui/Input';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

export default function ProjectsForm() {
    const { userData, addItem, updateItem, removeItem } = usePortfolio();

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-xl font-bold font-heading">Projects</h3>
                    <p className="text-gray-400 text-sm">Showcase your best work.</p>
                </div>
                <Button
                    onClick={() => addItem('projects', { title: '', link: '', description: '', technologies: '' })}
                    size="sm"
                    icon={Plus}
                >
                    Add Project
                </Button>
            </div>

            <div className="grid gap-6">
                {userData.projects.map((proj, index) => (
                    <Card key={proj.id} className="relative group">
                        <div className="absolute top-4 right-4 z-10">
                            <button
                                onClick={() => removeItem('projects', proj.id)}
                                className="p-2 text-gray-500 hover:text-red-400 hover:bg-white/5 rounded-full transition-colors"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="flex items-center gap-2 mb-6">
                            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/10 text-xs font-mono text-gray-400">
                                {index + 1}
                            </span>
                            <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Project Details</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-6">
                                <Input
                                    label="Project Title"
                                    value={proj.title}
                                    onChange={e => updateItem('projects', proj.id, 'title', e.target.value)}
                                    placeholder="e.g. E-Commerce Dashboard"
                                />
                                <Input
                                    label="Live Link / GitHub"
                                    value={proj.link}
                                    onChange={e => updateItem('projects', proj.id, 'link', e.target.value)}
                                    placeholder="https://..."
                                    icon={ExternalLink}
                                />
                                <Input
                                    label="Tech Stack"
                                    value={proj.technologies}
                                    onChange={e => updateItem('projects', proj.id, 'technologies', e.target.value)}
                                    placeholder="React, Node.js, Tailwind..."
                                    className="md:col-span-2"
                                    icon={Code2}
                                />
                                <div className="space-y-2 md:col-span-2">
                                    <div className="flex justify-between items-end">
                                        <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 ml-1">Description</label>
                                        <AIWriter type="project" onGenerate={(text) => updateItem('projects', proj.id, 'description', text)} />
                                    </div>
                                    <TextArea
                                        rows={3}
                                        value={proj.description}
                                        onChange={e => updateItem('projects', proj.id, 'description', e.target.value)}
                                        placeholder="Describe what you built and the impact it had..."
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 ml-1">Project Image</label>
                                <div className="relative aspect-video rounded-xl overflow-hidden border border-white/10 bg-black/20 group/image hover:border-white/20 transition-colors">
                                    {proj.image ? (
                                        <>
                                            <img src={proj.image} alt="Project" className="w-full h-full object-cover" />
                                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/image:opacity-100 transition-opacity flex items-center justify-center">
                                                <button
                                                    onClick={() => updateItem('projects', proj.id, 'image', null)}
                                                    className="p-2 bg-red-500/80 text-white rounded-full hover:bg-red-500 transition-colors"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </>
                                    ) : (
                                        <div className="h-full flex flex-col items-center justify-center text-gray-500 gap-2">
                                            <Camera className="w-8 h-8" />
                                            <span className="text-xs">Upload Thumbnail</span>
                                        </div>
                                    )}
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        onChange={(e) => {
                                            const file = e.target.files[0];
                                            if (file) {
                                                if (file.size > 2 * 1024 * 1024) {
                                                    alert("File size should be less than 2MB");
                                                    return;
                                                }
                                                const reader = new FileReader();
                                                reader.onloadend = () => {
                                                    updateItem('projects', proj.id, 'image', reader.result);
                                                };
                                                reader.readAsDataURL(file);
                                            }
                                        }}
                                    />
                                </div>
                                <p className="text-xs text-gray-500 text-center">Recommended: 16:9 aspect ratio, max 2MB</p>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {userData.projects.length === 0 && (
                <div className="text-center py-12 border border-dashed border-white/10 rounded-3xl bg-white/5">
                    <p className="text-gray-400 mb-4">No projects added yet.</p>
                    <Button variant="secondary" onClick={() => addItem('projects', { title: '', link: '', description: '', technologies: '' })} icon={Plus}>
                        Add Your First Project
                    </Button>
                </div>
            )}
        </div>
    );
}
