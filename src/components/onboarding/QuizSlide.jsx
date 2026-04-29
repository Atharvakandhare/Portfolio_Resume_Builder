import { motion } from 'framer-motion';
import { ArrowRight, Upload, X, Plus } from 'lucide-react';
import { useState, useRef } from 'react';

const QuizSlide = ({ question, value, onChange, onNext, onSkip }) => {
    // Local state for forms to handle intermediate changes before "Next"
    // For simple inputs, 'value' is passed directly.

    // File Upload Handler
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                onChange(reader.result); // Pass base64 back
            };
            reader.readAsDataURL(file);
        }
    };

    // Form Handler
    const handleFormChange = (key, val) => {
        onChange({ ...value, [key]: val });
    };

    const renderContent = () => {
        switch (question.type) {
            case 'text':
            case 'email':
                return (
                    <input
                        autoFocus
                        type={question.type}
                        value={value || ''}
                        onChange={(e) => onChange(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && onNext()}
                        className="w-full p-4 text-center text-2xl font-medium text-slate-900 border-b-2 border-slate-200 focus:border-blue-500 outline-none transition-colors bg-transparent placeholder:text-slate-300"
                        placeholder={question.placeholder}
                    />
                );
            case 'textarea':
                return (
                    <textarea
                        autoFocus
                        value={value || ''}
                        onChange={(e) => onChange(e.target.value)}
                        className="w-full p-4 text-xl border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:ring-0 outline-none transition-colors min-h-[150px] resize-none"
                        placeholder={question.placeholder}
                    />
                );
            case 'tags':
                // Value is an array
                const tags = Array.isArray(value) ? value : [];
                const [tagInput, setTagInput] = useState('');

                return (
                    <div className="w-full">
                        <div className="flex flex-wrap gap-2 mb-4 justify-center">
                            {tags.map((tag, i) => (
                                <span key={i} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1 animate-in zoom-in">
                                    {tag}
                                    <button onClick={() => {
                                        const newTags = tags.filter((_, idx) => idx !== i);
                                        onChange(newTags);
                                    }} className="hover:text-blue-600"><X size={14} /></button>
                                </span>
                            ))}
                        </div>
                        <input
                            autoFocus
                            type="text"
                            value={tagInput}
                            onChange={(e) => setTagInput(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    e.preventDefault();
                                    if (tagInput.trim()) {
                                        onChange([...tags, tagInput.trim()]);
                                        setTagInput('');
                                    } else {
                                        onNext();
                                    }
                                }
                            }}
                            className="w-full p-4 text-center text-xl border-b-2 border-slate-200 focus:border-blue-500 outline-none bg-transparent"
                            placeholder={question.placeholder}
                        />
                        <p className="text-sm text-slate-400 mt-2">Press Enter to add, empty Enter to continue</p>
                    </div>
                );
            case 'photo':
                return (
                    <div className="flex flex-col items-center gap-4">
                        {value ? (
                            <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-lg">
                                <img src={value} alt="Preview" className="w-full h-full object-cover" />
                                <button
                                    onClick={() => onChange(null)}
                                    className="absolute inset-0 bg-black/40 flex items-center justify-center text-white opacity-0 hover:opacity-100 transition-opacity"
                                >
                                    <X size={32} />
                                </button>
                            </div>
                        ) : (
                            <label className="w-48 h-48 rounded-full border-4 border-dashed border-slate-300 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all group">
                                <Upload className="text-slate-400 group-hover:text-blue-500 mb-2" size={32} />
                                <span className="text-sm text-slate-500 font-medium">Upload Photo</span>
                                <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                            </label>
                        )}
                    </div>
                );
            case 'form-project':
                // Value is object { title, link, technologies, description }
                const pVal = value || { title: '', link: '', technologies: '', description: '' };
                return (
                    <div className="w-full text-left space-y-4 max-w-lg mx-auto">
                        <input
                            placeholder="Project Title"
                            className="w-full p-3 border rounded-lg"
                            value={pVal.title}
                            onChange={e => handleFormChange('title', e.target.value)}
                        />
                        <input
                            placeholder="Tech Stack (e.g. React, Node)"
                            className="w-full p-3 border rounded-lg"
                            value={pVal.technologies}
                            onChange={e => handleFormChange('technologies', e.target.value)}
                        />
                        <input
                            placeholder="Link (GitHub/Live)"
                            className="w-full p-3 border rounded-lg"
                            value={pVal.link}
                            onChange={e => handleFormChange('link', e.target.value)}
                        />
                        <textarea
                            placeholder="Brief Description"
                            className="w-full p-3 border rounded-lg min-h-[100px]"
                            value={pVal.description}
                            onChange={e => handleFormChange('description', e.target.value)}
                        />
                    </div>
                );
            case 'form-experience':
                // Value is object { company, role, duration, description }
                const eVal = value || { company: '', role: '', duration: '', description: '' };
                return (
                    <div className="w-full text-left space-y-4 max-w-lg mx-auto">
                        <input
                            placeholder="Company Name"
                            className="w-full p-3 border rounded-lg"
                            value={eVal.company}
                            onChange={e => handleFormChange('company', e.target.value)}
                        />
                        <input
                            placeholder="Role / Job Title"
                            className="w-full p-3 border rounded-lg"
                            value={eVal.role}
                            onChange={e => handleFormChange('role', e.target.value)}
                        />
                        <input
                            placeholder="Duration (e.g. 2020 - Present)"
                            className="w-full p-3 border rounded-lg"
                            value={eVal.duration}
                            onChange={e => handleFormChange('duration', e.target.value)}
                        />
                        <textarea
                            placeholder="What did you achieve?"
                            className="w-full p-3 border rounded-lg min-h-[100px]"
                            value={eVal.description}
                            onChange={e => handleFormChange('description', e.target.value)}
                        />
                    </div>
                );
            case 'decision':
                return (
                    <div className="flex justify-center gap-6 mt-8">
                        <button
                            onClick={() => onNext(true)} // YES
                            className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-transform hover:scale-105"
                        >
                            Yes, Another!
                        </button>
                        <button
                            onClick={() => onNext(false)} // NO
                            className="bg-slate-200 text-slate-700 px-8 py-3 rounded-xl font-medium hover:bg-slate-300 transition-colors"
                        >
                            No, I'm Done
                        </button>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="text-center w-full">
            {/* Headers are passed from parent usually, but we can render here if needed */}
            {renderContent()}

            {/* Only show Next button if it's NOT a decision slide (buttons handled above) */}
            {question.type !== 'decision' && (
                <div className="mt-8 flex justify-center gap-4">
                    {onSkip && (
                        <button onClick={onSkip} className="text-slate-400 text-sm hover:text-slate-600">
                            Skip
                        </button>
                    )}
                    <button
                        onClick={() => onNext()}
                        className="group bg-slate-900 text-white px-8 py-3 rounded-xl font-semibold text-lg hover:bg-slate-800 transition-all flex items-center gap-2"
                    >
                        Next <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            )}
        </div>
    );
};

export default QuizSlide;
