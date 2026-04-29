import React from 'react';
import DynamicThemeRenderer from '../components/renderer/DynamicThemeRenderer';
import modernDarkTheme from '../data/themes/modern-dark.json';

export default function DynamicPreviewPage() {
    return (
        <div>
            <DynamicThemeRenderer themeConfig={modernDarkTheme} />
        </div>
    );
}
