import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

const PreviewFrame = ({ children, className, config }) => {
    const [contentRef, setContentRef] = useState(null);
    const mountNode = contentRef?.contentWindow?.document?.body;

    useEffect(() => {
        if (!contentRef) return;
        const doc = contentRef.contentWindow.document;

        // Copy styles from main document
        doc.head.innerHTML = '';

        // Copy all style tags and link rel=stylesheet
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

        // Apply Custom Theme Config
        if (config) {
            const fontMap = {
                sans: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
                serif: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',
                mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'
            };

            const radiusMap = {
                'rounded-none': '0px',
                'rounded-lg': '0.5rem',
                'rounded-2xl': '1rem'
            };

            const style = doc.createElement('style');
            style.innerHTML = `
                body, .font-sans, .font-serif, .font-mono {
                    font-family: ${fontMap[config.font] || fontMap.sans} !important;
                }
                .rounded-2xl, .rounded-xl, .rounded-lg, .rounded-md, .rounded-sm, .rounded {
                    border-radius: ${radiusMap[config.borderRadius] || '1rem'} !important;
                }
            `;
            doc.head.appendChild(style);
        }


        doc.body.className = "min-h-screen font-sans";

        // Viewport meta
        const meta = doc.createElement('meta');
        meta.name = "viewport";
        meta.content = "width=device-width, initial-scale=1.0";
        doc.head.appendChild(meta);

    }, [contentRef, config]);

    return (
        <iframe
            ref={setContentRef}
            className={className}
            title="Preview"
        >
            {mountNode && createPortal(children, mountNode)}
        </iframe>
    );
};

export default PreviewFrame;
