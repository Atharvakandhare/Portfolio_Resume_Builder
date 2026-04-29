import React from 'react';
import { getBlockComponent } from '../../utils/BlockRegistry';
import { usePortfolio } from '../../context/PortfolioContext';

/**
 * DynamicThemeRenderer
 * 
 * This component takes a theme configuration object (JSON) and renders
 * the portfolio by iterating through the defined sections.
 * 
 * @param {Object} themeConfig - The JSON configuration for the theme
 */
export default function DynamicThemeRenderer({ themeConfig }) {
    const { userData } = usePortfolio();

    if (!themeConfig || !themeConfig.sections) {
        return <div className="p-10 text-center text-red-500">Invalid Theme Configuration</div>;
    }

    return (
        <div style={themeConfig.globalStyles?.container || {}} className={themeConfig.globalClasses || ""}>
            {/* Global Style Injection (if needed for fonts across the whole page) */}
            {themeConfig.globalStyles?.fontFamily && (
                <style>{`
                    body { font-family: ${themeConfig.globalStyles.fontFamily}, sans-serif; }
                `}</style>
            )}

            {themeConfig.sections.map((section, index) => {
                const BlockComponent = getBlockComponent(section.type);

                if (!BlockComponent) {
                    console.warn(`Component type "${section.type}" not found in BlockRegistry.`);
                    return null;
                }

                // Merge default props from registry with specific props from theme config
                // and pass necessary user data context
                return (
                    <section key={section.id || index} id={section.id} className={section.wrapperClasses || ""}>
                        <BlockComponent
                            {...section.props}
                            userData={userData} // Pass global user data to every block
                        />
                    </section>
                );
            })}
        </div>
    );
}
