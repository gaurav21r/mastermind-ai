export interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
}

export interface InjectionTarget {
    /** CSS selector for parent elements to inject buttons into */
    parentSelector: string;
    /** CSS selector to extract data attributes from (relative to parent or document) */
    dataSelector?: string;
    /** Attributes to extract from dataSelector element */
    extractAttributes?: string[];
    /** Custom data extractor function (as string to be eval'd in webview context) */
    dataExtractor?: string;
    /** Position to insert the button: 'prepend' | 'append' | 'before' | 'after' */
    position?: 'prepend' | 'append' | 'before' | 'after';
}

export interface InjectionConfig {
    /** Array of injection targets for this service */
    targets: InjectionTarget[];
    /** Button styles (CSS string) */
    buttonStyles?: string;
    /** Button class name */
    buttonClass?: string;
    /** Button inner HTML */
    buttonContent?: string;
}

export interface AIService {
    id: string;
    label: string;
    url: string;
    partition: string;
    injection: InjectionConfig;
}

export interface MastermindMessage {
    type: 'button-click';
    service: string;
    targetIndex: number;
    elementIndex: number;
    conversationId?: string;
    title?: string;
    content?: string;
    role?: string;
    threadId?: string;
    timestamp: number;
}

export interface IChatTreeItem {
    id: string;
    parentID: string;
    prompt: string;
    url?: string;
}
