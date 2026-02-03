import { AIService } from './types';

export const AI_SERVICES: AIService[] = [
    { 
        id: 'chatgpt',
        label: 'ChatGPT', 
        url: 'https://chatgpt.com', 
        partition: 'persist:chatgpt',
        injection: {
            targets: [
                {
                    parentSelector: '#history [data-sidebar-item="true"]',
                    dataExtractor: `(el) => ({ 
                        conversationId: el?.href,
                        title: el?.innerText
                    })`,
                    position: 'after'
                }
            ],
            buttonStyles: `
                background: #000; color: #fff; border: none; border-radius: 4px;
                padding: 4px 8px; font-size: 11px; cursor: pointer; margin: 4px;
                opacity: 0.7; transition: opacity 0.2s;
            `,
            buttonContent: '⚡ Save',
            buttonClass: 'mastermind-btn'
        }
    },
    { 
        id: 'perplexity',
        label: 'Perplexity', 
        url: 'https://www.perplexity.ai', 
        partition: 'persist:perplexity',
        injection: {
            targets: [
                {
                    parentSelector: '[data-testid="thread-message"]',
                    dataExtractor: `(el) => ({ 
                        threadId: window.location.pathname.split('/search/')[1] || null,
                        content: el.textContent?.substring(0, 100) || ''
                    })`,
                    position: 'prepend'
                }
            ],
            buttonStyles: `
                background: #1a1a2e; color: #00d9ff; border: 1px solid #00d9ff; border-radius: 4px;
                padding: 4px 8px; font-size: 11px; cursor: pointer; margin: 4px;
                opacity: 0.8; transition: opacity 0.2s;
            `,
            buttonContent: '⚡ Save',
            buttonClass: 'mastermind-btn'
        }
    },
    { 
        id: 'claude',
        label: 'Claude', 
        url: 'https://claude.ai', 
        partition: 'persist:claude',
        injection: {
            targets: [
                {
                    parentSelector: '[data-testid="user-message"], [data-testid="assistant-message"]',
                    dataExtractor: `(el) => ({ 
                        conversationId: window.location.pathname.split('/chat/')[1] || null,
                        role: el.dataset.testid?.includes('user') ? 'user' : 'assistant',
                        content: el.textContent?.substring(0, 100) || ''
                    })`,
                    position: 'prepend'
                }
            ],
            buttonStyles: `
                background: #d97706; color: #fff; border: none; border-radius: 4px;
                padding: 4px 8px; font-size: 11px; cursor: pointer; margin: 4px;
                opacity: 0.8; transition: opacity 0.2s;
            `,
            buttonContent: '⚡ Save',
            buttonClass: 'mastermind-btn'
        }
    },
    { 
        id: 'gemini',
        label: 'Gemini', 
        url: 'https://gemini.google.com', 
        partition: 'persist:gemini',
        injection: {
            targets: [
                {
                    parentSelector: 'message-content',
                    dataExtractor: `(el) => ({ 
                        conversationId: window.location.pathname || null,
                        content: el.textContent?.substring(0, 100) || ''
                    })`,
                    position: 'prepend'
                }
            ],
            buttonStyles: `
                background: #4285f4; color: #fff; border: none; border-radius: 4px;
                padding: 4px 8px; font-size: 11px; cursor: pointer; margin: 4px;
                opacity: 0.8; transition: opacity 0.2s;
            `,
            buttonContent: '⚡ Save',
            buttonClass: 'mastermind-btn'
        }
    },
];
