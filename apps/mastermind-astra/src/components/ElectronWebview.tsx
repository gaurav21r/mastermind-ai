import { useState, useEffect, useRef, CSSProperties } from 'react';

// Extend Window interface to include electronAPI for Electron context detection
declare global {
    interface Window {
        electronAPI?: unknown;
    }
}

/**
 * Electron Webview Attributes
 * 
 * These are all the attributes that can be passed to an Electron <webview> tag.
 * @see https://www.electronjs.org/docs/latest/api/webview-tag
 */
export interface WebviewAttributes {
    /**
     * The URL to load in the webview. Must be a valid URL starting with http://, https://, 
     * file://, or about:blank.
     */
    src?: string;

    /**
     * If "on", the webview will have node integration and can use node APIs like require 
     * and process to access low level system resources.
     */
    nodeintegration?: 'on' | 'off';

    /**
     * If "on", the webview will be able to use node integration in sub frames such as iframes.
     */
    nodeintegrationinsubframes?: 'on' | 'off';

    /**
     * If "on", the webview's renderer process will be allowed to access the Electron API.
     */
    enableremotemodule?: 'on' | 'off';

    /**
     * Sets the session used by the page. If partition starts with persist:, the page will 
     * use a persistent session available to all pages in the app with the same partition.
     * If there is no persist: prefix, the page will use an in-memory session.
     */
    partition?: string;

    /**
     * If "on", the guest page will be allowed to open new windows. 
     * Popups are disabled by default.
     */
    allowpopups?: 'on' | 'off';

    /**
     * A list of strings which specifies the web preferences to be set on the webview, 
     * separated by comma.
     */
    webpreferences?: string;

    /**
     * Sets the referrer URL for the guest page.
     */
    httpreferrer?: string;

    /**
     * Sets the user agent for the guest page before the page is navigated to.
     */
    useragent?: string;

    /**
     * If "on", the webview will not render while it's not visible. (similar to lazy loading)
     */
    disablewebsecurity?: 'on' | 'off';

    /**
     * Specifies a script that will be loaded before other scripts run in the guest page.
     * The protocol of script's URL must be file: (even when using asar: archives) because 
     * it will be loaded by Node's require under the hood, which treats asar: archives as 
     * virtual directories.
     */
    preload?: string;

    /**
     * If "on", will disable blinking features like animation, requestAnimationFrame, 
     * CSS animations, and transitions.
     */
    disableblinkfeatures?: string;

    /**
     * A list of strings which specifies the blink features to be enabled separated by comma.
     */
    enableblinkfeatures?: string;

    /**
     * A value that links the webview to a specific webContents. When a webview first loads 
     * a new webContents is created, and this attribute is set to its instance identifier.
     */
    webcontentsid?: string;

    /**
     * If "on", the webview container will automatically resize within the bounds specified
     * by the attributes minwidth, minheight, maxwidth, and maxheight.
     */
    autosize?: 'on' | 'off';

    /**
     * Minimum width of the webview container when autosize is enabled.
     */
    minwidth?: number;

    /**
     * Minimum height of the webview container when autosize is enabled.
     */
    minheight?: number;

    /**
     * Maximum width of the webview container when autosize is enabled.
     */
    maxwidth?: number;

    /**
     * Maximum height of the webview container when autosize is enabled.
     */
    maxheight?: number;
}

/**
 * Props for the ElectronWebview component.
 * 
 * All webview attributes are passed through to the underlying <webview> tag when running
 * in Electron context. The style prop is applied to the wrapper div.
 */
export interface ElectronWebviewProps extends WebviewAttributes {
    /**
     * CSS styles to apply to the wrapper div element.
     * In web context, these styles are applied to the fallback placeholder div.
     * In Electron context, these styles are applied to the div containing the webview.
     */
    style?: CSSProperties;

    /**
     * CSS class name(s) to apply to the wrapper div element.
     */
    className?: string;

    /**
     * Callback fired when the webview DOM element is attached.
     * Provides access to the underlying webview element for advanced operations.
     * Only fires in Electron context.
     */
    onWebviewRef?: (webview: Element | null) => void;
}

/**
 * Converts webview props to HTML attributes string for use in dangerouslySetInnerHTML.
 * Filters out React-specific props and converts values to proper HTML attribute format.
 */
const webviewPropsToAttributesString = (props: WebviewAttributes): string => {
    const attributeEntries: string[] = [];

    const webviewAttributeKeys: (keyof WebviewAttributes)[] = [
        'src', 'nodeintegration', 'nodeintegrationinsubframes', 'enableremotemodule',
        'partition', 'allowpopups', 'webpreferences', 'httpreferrer', 'useragent',
        'disablewebsecurity', 'preload', 'disableblinkfeatures', 'enableblinkfeatures',
        'webcontentsid', 'autosize', 'minwidth', 'minheight', 'maxwidth', 'maxheight'
    ];

    for (const key of webviewAttributeKeys) {
        const value = props[key];
        if (value !== undefined && value !== null) {
            // Escape quotes in attribute values to prevent XSS
            const escapedValue = String(value).replace(/"/g, '&quot;');
            attributeEntries.push(`${key}="${escapedValue}"`);
        }
    }

    return attributeEntries.join(' ');
};

/**
 * ElectronWebview Component
 * 
 * Renders an Electron <webview> tag when running in Electron context,
 * otherwise renders a fallback div for web context.
 * 
 * In Electron context, the component uses dangerouslySetInnerHTML to inject a <webview> tag
 * since React doesn't natively recognize Electron's custom webview element.
 * 
 * @example
 * ```tsx
 * // Basic usage
 * <ElectronWebview 
 *   src="https://example.com"
 *   style={{ width: '100%', height: '400px' }}
 * />
 * 
 * // With preload script and node integration
 * <ElectronWebview
 *   src="https://example.com"
 *   preload="file:///path/to/preload.js"
 *   nodeintegration="on"
 *   style={{ width: '800px', height: '600px' }}
 *   onWebviewRef={(webview) => console.log('Webview attached:', webview)}
 * />
 * ```
 */
const ElectronWebview = ({
    style,
    className,
    onWebviewRef,
    ...webviewProps
}: ElectronWebviewProps) => {
    const [isElectron, setIsElectron] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Detect Electron context by checking for electronAPI
        setIsElectron(typeof window !== 'undefined' && !!window.electronAPI);
    }, []);

    // Notify consumer when webview is attached
    useEffect(() => {
        if (isElectron && containerRef.current && onWebviewRef) {
            const webview = containerRef.current.querySelector('webview');
            onWebviewRef(webview);
        }
    }, [isElectron, onWebviewRef]);

    if (isElectron) {
        const attributesString = webviewPropsToAttributesString(webviewProps);
        
        // Using dangerouslySetInnerHTML to render webview tag since React doesn't recognize it
        return (
            <div
                ref={containerRef}
                style={style}
                className={className}
                dangerouslySetInnerHTML={{
                    __html: `<webview ${attributesString} style="width: 100%; height: 100%;"></webview>`
                }}
            />
        );
    }

    // Fallback for non-Electron (web) context
    const fallbackStyle: CSSProperties = {
        backgroundColor: '#f0f0f0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '12px',
        color: '#666',
        border: '1px dashed #ccc',
        ...style,
    };

    return (
        <div style={fallbackStyle} className={className}>
            Web Context - Webview unavailable
        </div>
    );
};

export default ElectronWebview;