import { useState, useEffect, forwardRef, useImperativeHandle, useRef } from 'react';
import { createPortal } from 'react-dom';
import { usePortfolio } from '../context/PortfolioContext';
import { useNavigate } from 'react-router-dom';
import { Download, Edit2, ArrowLeft, Smartphone, Tablet, Monitor, FileText } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import clsx from 'clsx';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { getThemeComponent, themes } from '../utils/themeConfig';

const PreviewFrame = forwardRef(({ children, viewMode, className }, ref) => {
    const [contentRef, setContentRef] = useState(null);
    const mountNode = contentRef?.contentWindow?.document?.body;

    // Expose print functionality
    useImperativeHandle(ref, () => ({
        print: () => {
            if (contentRef && contentRef.contentWindow) {
                contentRef.contentWindow.focus(); // Required for some browsers
                contentRef.contentWindow.print();
            }
        }
    }));

    useEffect(() => {
        if (!contentRef) return;
        const doc = contentRef.contentWindow.document;

        // Copy styles from main document
        doc.head.innerHTML = '';

        const styles = Array.from(document.querySelectorAll('style, link[rel="stylesheet"]'));
        styles.forEach(style => {
            const clone = style.cloneNode(true);
            if (clone.tagName === 'LINK' && clone.getAttribute('href')) {
                const href = clone.getAttribute('href');
                if (href.startsWith('/')) {
                    clone.href = window.location.origin + href;
                }
            }
            doc.head.appendChild(clone);
        });

        // Base styles for the body
        doc.body.className = "min-h-screen font-sans bg-white text-slate-900";

        // Print specific styles to remove margins and force backgrounds
        const style = doc.createElement('style');
        style.textContent = `
            @media print {
                @page { margin: 0; size: auto; }
                body { background: white !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
            }
        `;
        doc.head.appendChild(style);

        const meta = doc.createElement('meta');
        meta.name = "viewport";
        meta.content = "width=device-width, initial-scale=1.0";
        doc.head.appendChild(meta);

    }, [contentRef]);

    return (
        <iframe
            ref={setContentRef}
            className={className}
            title="Preview"
        >
            {mountNode && createPortal(children, mountNode)}
        </iframe>
    );
});

PreviewFrame.displayName = 'PreviewFrame';

export default function PortfolioPreview() {
    const { userData, theme, setTheme, projectType } = usePortfolio();
    const navigate = useNavigate();
    const [viewMode, setViewMode] = useState('desktop'); // desktop, tablet, mobile
    const previewRef = useRef();

    const handleDownload = async () => {
        const zip = new JSZip();

        // Root folder
        const folderName = `${userData.fullName.replace(/\s+/g, '-').toLowerCase()}-portfolio`;
        const root = zip.folder(folderName);

        // 1. User Data
        const exportData = {
            ...userData,
            meta: {
                theme: theme,
                exportedAt: new Date().toISOString(),
                version: "1.0.0"
            }
        };
        root.file("data.json", JSON.stringify(exportData, null, 2));

        // 2. README
        const readmeContent = `# ${userData.fullName} - Portfolio Data

This archive contains your portfolio data and a static HTML preview.

## Contents
- **index.html**: Your portfolio website! Open this file in any browser to view your portfolio.
- **data.json**: Contains your profile data and configuration.

## Usage
Simply double-click **index.html** to view your website.
`;
        root.file("README.md", readmeContent);

        // 3. Static HTML
        try {
            const ReactDOMServer = await import('react-dom/server');
            const { PortfolioContext } = await import('../context/PortfolioContext');

            const staticMarkup = ReactDOMServer.renderToStaticMarkup(
                <PortfolioContext.Provider value={{
                    userData,
                    theme,
                    isStatic: true,
                    setUserData: () => { },
                    updateUserData: () => { },
                    setTheme: () => { },
                    colorSchemes: {},
                    selectedColor: 'blue',
                    setSelectedColor: () => { },
                    currentColor: { primary: '', text: '', accent: '', hover: '' }
                }}>
                    <CurrentThemeComponent />
                </PortfolioContext.Provider>
            );

            // Scrape current CSS
            let css = "";
            for (const styleSheet of document.styleSheets) {
                try {
                    const rules = styleSheet.cssRules || styleSheet.rules;
                    if (rules) {
                        for (const rule of rules) {
                            css += rule.cssText;
                        }
                    }
                } catch (e) {
                    console.warn("Could not read stylesheet rules", e);
                }
            }

            const fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${userData.fullName} - Portfolio</title>
    <style>
        ${css}
    </style>
</head>
<body class="bg-gray-50 text-gray-900">
    <div id="root">${staticMarkup}</div>
    <script>
        console.log("Static Portfolio Generated by AI Portfolio Builder");
    </script>
</body>
</html>`;

            root.file("index.html", fullHtml);

        } catch (error) {
            console.error("Failed to generate static HTML:", error);
            root.file("ERROR_LOG.txt", "Failed to generate static HTML. Please contact support.\nError: " + error.message);
        }

        const content = await zip.generateAsync({ type: "blob" });
        saveAs(content, `${folderName}.zip`);
    };

    const handlePrint = () => {
        if (previewRef.current) {
            previewRef.current.print();
        }
    };

    const CurrentThemeComponent = getThemeComponent(theme);

    return (
        <div className="h-screen overflow-hidden bg-neutral-900 relative flex flex-col">
            <Helmet>
                <title>{userData.seo?.title || `${userData.fullName} - Portfolio`}</title>
                <meta name="description" content={userData.seo?.description || `Portfolio of ${userData.fullName}`} />
                {userData.seo?.image && <meta property="og:image" content={userData.seo?.image} />}
            </Helmet>

            <button
                onClick={() => navigate('/editor')}
                className="absolute top-6 left-6 z-50 p-2 bg-white/10 text-white rounded-full hover:bg-white/20 transition-colors backdrop-blur-sm"
                title="Back to Editor"
            >
                <ArrowLeft size={24} />
            </button>

            {/* View Mode Switcher */}
            <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-white/90 backdrop-blur border border-slate-200 shadow-xl rounded-full px-6 py-3 flex items-center gap-6">
                <button
                    onClick={() => setViewMode('mobile')}
                    className={clsx("transition-colors hover:text-blue-600", viewMode === 'mobile' ? 'text-blue-600' : 'text-slate-400')}
                    title="Mobile View"
                >
                    <Smartphone size={20} />
                </button>
                <button
                    onClick={() => setViewMode('tablet')}
                    className={clsx("transition-colors hover:text-blue-600", viewMode === 'tablet' ? 'text-blue-600' : 'text-slate-400')}
                    title="Tablet View"
                >
                    <Tablet size={20} />
                </button>
                <button
                    onClick={() => setViewMode('desktop')}
                    className={clsx("transition-colors hover:text-blue-600", viewMode === 'desktop' ? 'text-blue-600' : 'text-slate-400')}
                    title="Desktop View"
                >
                    <Monitor size={20} />
                </button>
            </div>

            {/* Floating Controls */}
            <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-3">
                {/* Theme Selector Panel */}
                <div className="bg-white rounded-xl shadow-2xl p-2 mb-2 flex flex-col space-y-1 max-h-80 overflow-y-auto" style={{ minWidth: '180px' }}>
                    <p className="text-xs font-bold text-gray-500 uppercase px-3 py-2 sticky top-0 bg-white border-b z-10">Select Theme</p>
                    {themes.filter(t => t.type === 'both' || t.type === projectType).map(t => (
                        <button
                            key={t.id}
                            onClick={() => setTheme(t.id)}
                            disabled={!t.component}
                            className={`text-left px-3 py-2 text-sm rounded-lg transition-colors flex items-center justify-between group ${theme === t.id ? 'bg-indigo-100 text-indigo-700 font-medium' : 'text-gray-700 hover:bg-gray-100'}`}
                        >
                            <span>{t.name}</span>
                            {!t.component && <span className="text-[10px] bg-gray-100 text-gray-400 px-1 rounded">Soon</span>}
                        </button>
                    ))}
                </div>

                <div className="flex space-x-2">
                    <button
                        onClick={() => navigate('/editor')}
                        className="p-3 bg-gray-900 text-white rounded-full shadow-lg hover:bg-gray-800 transition-colors"
                        title="Edit Data"
                    >
                        <Edit2 className="w-6 h-6" />
                    </button>
                    {/* Resume Only Options */}
                    {(projectType === 'resume' || !projectType) && (
                        <button
                            onClick={handlePrint}
                            className="p-3 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 transition-colors"
                            title="Save as PDF / Print"
                        >
                            <FileText className="w-6 h-6" />
                        </button>
                    )}
                    {/* Portfolio Only Options */}
                    {projectType === 'portfolio' && (
                        <button
                            onClick={handleDownload}
                            className="p-3 bg-green-600 text-white rounded-full shadow-lg hover:bg-green-700 transition-colors"
                            title="Download Website (ZIP)"
                        >
                            <Download className="w-6 h-6" />
                        </button>
                    )}
                </div>
            </div>

            <div className="bg-gray-900 text-white p-2 text-center text-sm">
                You are viewing a live preview of your portfolio.
            </div>

            {/* Theme Render Area */}
            <div className={clsx(
                "flex-1 w-full flex justify-center items-start",
                viewMode === 'desktop' ? "h-full overflow-hidden" : "h-full overflow-y-auto pt-8 pb-24"
            )}>
                <div className={clsx(
                    "transition-all duration-500 ease-in-out bg-white shadow-2xl overflow-hidden origin-top relative",
                    viewMode === 'mobile' && "w-[375px] h-[812px] min-h-[812px] rounded-[3rem] border-[8px] border-slate-800 ring-1 ring-white/10 shrink-0",
                    viewMode === 'tablet' && "w-[768px] h-[1024px] min-h-[1024px] rounded-xl border-4 border-slate-800 shrink-0",
                    viewMode === 'desktop' && "w-full h-full rounded-none border-none"
                )}>
                    <PreviewFrame
                        ref={previewRef}
                        viewMode={viewMode}
                        className="w-full h-full border-0"
                    >
                        <CurrentThemeComponent />
                    </PreviewFrame>
                </div>
            </div>
        </div>
    );
}
