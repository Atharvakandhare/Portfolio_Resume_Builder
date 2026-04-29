import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { BlockRegistry } from '../utils/BlockRegistry';
import { Plus, Save, Trash2, MoveUp, MoveDown, LayoutTemplate } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ThemeBuilder() {
    const { customThemeConfig, setCustomThemeConfig, setTheme } = usePortfolio();
    const navigate = useNavigate();

    // Initialize blocks from existing config or start empty
    const [blocks, setBlocks] = useState(customThemeConfig?.blocks || []);

    const availableBlocks = Object.keys(BlockRegistry).map(key => ({
        type: key,
        ...BlockRegistry[key]
    }));

    const addBlock = (type) => {
        setBlocks([...blocks, { type, props: {} }]);
    };

    const removeBlock = (index) => {
        const newBlocks = [...blocks];
        newBlocks.splice(index, 1);
        setBlocks(newBlocks);
    };

    const moveBlock = (index, direction) => {
        const newBlocks = [...blocks];
        const targetIndex = index + direction;

        if (targetIndex >= 0 && targetIndex < newBlocks.length) {
            [newBlocks[index], newBlocks[targetIndex]] = [newBlocks[targetIndex], newBlocks[index]];
            setBlocks(newBlocks);
        }
    };

    const handleSave = () => {
        setCustomThemeConfig({
            ...customThemeConfig,
            blocks: blocks
        });
        setTheme('generated'); // Switch active theme to 'Generated' (Universal Engine)
        navigate('/preview');
    };

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar - Available Blocks */}
            <div className="w-80 bg-white border-r border-gray-200 p-6 flex flex-col h-screen sticky top-0">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <LayoutTemplate className="w-5 h-5 text-indigo-600" />
                    Block Library
                </h2>
                <div className="space-y-3 overflow-y-auto flex-1">
                    {availableBlocks.map((block) => (
                        <button
                            key={block.type}
                            onClick={() => addBlock(block.type)}
                            className="w-full text-left p-4 rounded-xl border border-gray-200 hover:border-indigo-500 hover:bg-indigo-50 transition-all group"
                        >
                            <div className="font-bold text-gray-800 group-hover:text-indigo-700">{block.label}</div>
                            <div className="text-xs text-gray-500 mt-1">Click to add</div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Main Canvas - Layout Editor */}
            <div className="flex-1 p-12 overflow-y-auto">
                <div className="max-w-3xl mx-auto">
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">Theme Builder</h1>
                            <p className="text-gray-500 mt-2">Design your layout by stacking blocks.</p>
                        </div>
                        <button
                            onClick={handleSave}
                            className="bg-indigo-600 text-white px-6 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-indigo-700 transition-transform hover:scale-105 shadow-lg shadow-indigo-200"
                        >
                            <Save className="w-5 h-5" />
                            Save & Preview
                        </button>
                    </div>

                    <div className="space-y-4">
                        {blocks.length === 0 ? (
                            <div className="border-2 border-dashed border-gray-300 rounded-3xl p-12 text-center text-gray-400">
                                <Plus className="w-12 h-12 mx-auto mb-4 opacity-50" />
                                <p className="text-lg">Your layout is empty.</p>
                                <p className="text-sm">Click blocks on the left to add them.</p>
                            </div>
                        ) : (
                            blocks.map((block, index) => (
                                <div key={index} className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex items-center justify-between group hover:shadow-md transition-all">
                                    <div className="flex items-center gap-4">
                                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-400">
                                            {index + 1}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900">{BlockRegistry[block.type]?.label || block.type}</h3>
                                            <p className="text-xs text-gray-500 font-mono">{block.type}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button
                                            onClick={() => moveBlock(index, -1)}
                                            disabled={index === 0}
                                            className="p-2 hover:bg-gray-100 rounded-lg disabled:opacity-30 transition-colors"
                                        >
                                            <MoveUp className="w-5 h-5 text-gray-600" />
                                        </button>
                                        <button
                                            onClick={() => moveBlock(index, 1)}
                                            disabled={index === blocks.length - 1}
                                            className="p-2 hover:bg-gray-100 rounded-lg disabled:opacity-30 transition-colors"
                                        >
                                            <MoveDown className="w-5 h-5 text-gray-600" />
                                        </button>
                                        <div className="w-px h-6 bg-gray-200 mx-2"></div>
                                        <button
                                            onClick={() => removeBlock(index)}
                                            className="p-2 hover:bg-red-50 text-red-500 rounded-lg transition-colors"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
