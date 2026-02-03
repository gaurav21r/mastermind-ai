import { AIService } from './types';

/**
 * Generates the JavaScript injection script for a given AI service
 * This script will be executed in the webview context to inject custom buttons
 */
export const generateInjectionScript = (service: AIService): string => {
    const config = service.injection;
    
    return `
(function() {
    const SERVICE_ID = '${service.id}';
    const BUTTON_CLASS = '${config.buttonClass || 'mastermind-btn'}';
    const MARKER_ATTR = 'data-mastermind-injected';
    
    // Inject global styles once
    if (!document.getElementById('mastermind-styles')) {
        const style = document.createElement('style');
        style.id = 'mastermind-styles';
        style.textContent = \`
            .\${BUTTON_CLASS} { ${config.buttonStyles || ''} }
            .\${BUTTON_CLASS}:hover { opacity: 1 !important; }
        \`;
        document.head.appendChild(style);
    }

    const targets = ${JSON.stringify(config.targets)};

    function injectButtons() {
        targets.forEach((target, targetIndex) => {
            const parents = document.querySelectorAll(target.parentSelector);
            console.log('parents', parents);
            parents.forEach((parent, index) => {
                // Skip if already injected
                if (parent.querySelector('.' + BUTTON_CLASS + '[' + MARKER_ATTR + '="' + targetIndex + '"]')) {
                    return;
                }

                // Create button
                const btn = document.createElement('button');
                btn.className = BUTTON_CLASS;
                btn.setAttribute(MARKER_ATTR, String(targetIndex));
                btn.innerHTML = '${config.buttonContent || '⚡'}';
                
                // Extract data using the configured extractor
                let extractedData = {};
                try {
                    const extractorFn = ${config.targets[0]?.dataExtractor || '(el) => ({})'};
                    extractedData = extractorFn(parent);
                } catch (e) {
                    console.warn('[Mastermind] Data extraction failed:', e);
                }

                // Store data on button
                btn.dataset.mastermindData = JSON.stringify({
                    service: SERVICE_ID,
                    targetIndex,
                    elementIndex: index,
                    ...extractedData,
                    timestamp: Date.now()
                });

                // Click handler - send to parent renderer via bridge
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    const data = JSON.parse(btn.dataset.mastermindData || '{}');
                    
                    if (window.mastermindBridge && window.mastermindBridge.sendToHost) {
                        window.mastermindBridge.sendToHost('mastermind-action', {
                            type: 'button-click',
                            ...data
                        });
                    } else {
                        console.warn('[Mastermind] Bridge not available');
                    }
                });

                // Insert button based on position config
                const position = target.position || 'prepend';
                switch (position) {
                    case 'prepend':
                        parent.insertBefore(btn, parent.firstChild);
                        break;
                    case 'append':
                        parent.appendChild(btn);
                        break;
                    case 'before':
                        parent.parentNode?.insertBefore(btn, parent);
                        break;
                    case 'after':
                        parent.parentNode?.insertBefore(btn, parent.nextSibling);
                        break;
                }
            });
        });
    }

    // Initial injection
    setTimeout(() => { injectButtons(); }, 5000);

    // // Set up MutationObserver for dynamic content
    // const observer = new MutationObserver((mutations) => {
    //     // Debounce injection
    //     clearTimeout(window._mastermindInjectTimeout);
    //     window._mastermindInjectTimeout = setTimeout(injectButtons, 100);
    // });

    // observer.observe(document.body, {
    //     childList: true,
    //     subtree: true
    // });

    console.log('[Mastermind] Injection script loaded for', SERVICE_ID);
})();
`;
};

/**
 * Get preload path for webview
 * Resolves the correct path for the webview preload script
 */
export const getPreloadPath = () => {
    // This assumes the electron app serves from a known location
    // Adjust based on your build setup
    if (typeof window !== 'undefined' && (window as Window & { __dirname?: string }).__dirname) {
        return `file://${(window as Window & { __dirname?: string }).__dirname}/webview-preload.js`;
    }
    // Fallback for development - adjust path as needed
    return 'file:///Users/gr/htdocs/tools/mastermind-ai/apps/mastermind-electron/src/webview-preload.js';
};
