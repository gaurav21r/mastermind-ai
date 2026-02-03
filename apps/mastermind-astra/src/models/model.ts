import {User as FirebaseUser} from 'firebase/auth';


/**
 * Interface for nested/recursive DharanaSutra content structure
 * Each node can have children that are also DharanaSutraContent2 nodes
 */
export interface IDharanaSutraContent {
    id: string;
    text: string;
    children?: IDharanaSutraContent[];
    /**
     * If true, this node and all its children will be expanded by default on mount
     */
    openByDefault?: boolean;
    /**
     * Optional icon filename (without extension) that will be loaded from /assets/icons/
     * Example: "start" will load /assets/icons/start.svg
     */
    icon?: string;
}

export interface UserSettings {
    userID: FirebaseUser['uid'];
    /**
     * The language the user wants to see the app in.
     * @default "en"
     */
    language: 'en' | 'hi';
    /**
     * The theme the user wants to see the app in.
     * @default "light"
     */
    theme: 'light' | 'dark';
    /**
     * The date format the user wants to see the app in.
     * @default "DD-MM-YYYY"
     */
    dateFormat: 'DD-MM-YYYY' | 'MM-DD-YYYY';
}

export interface IRevClockSettings {
    startTime: Date;
    endTime: Date;
    isSecondsVisible: boolean;
    opacity: number;
    userID?: string;
    isDateVisible?: boolean;

}

/**
 * Settings for Focus Time functionality including TickTick integration and daily targets
 */
export interface IFocusTimeSettings {
    /**
     * TickTick authentication cookie for API integration
     */
    tickTickCookie: string;
    /**
     * Daily focus time targets for each day of the week (in minutes)
     */
    dailyTargets: {
        mon: number;
        tue: number;
        wed: number;
        thu: number;
        fri: number;
        sat: number;
        sun: number;
    };
    /**
     * User ID associated with these settings
     */
    userID: string;
    /**
     * Whether to show today's task calendar in the focus time view
     * @default true
     */
    isTodaysTaskCalendarVisible: boolean;

    dharanaSutraAsString: string;
}

/**
 * Settings for Inspiration display functionality
 */
export interface IInspirationSettings {
    /**
     * The inspirational text to display
     */
    inspirationalText: string;
    /**
     * Whether to show the inspirational text
     * @default true
     */
    isInspirationalTextVisible: boolean;
    /**
     * URL for the inspirational image
     */
    inspirationalImageURL: string;
    /**
     * Whether to show the inspirational image
     * @default true
     */
    isInspirationalImageVisible: boolean;
    /**
     * User ID associated with these settings
     */
    userID: string;
}

export const defaultRevClockSettings: IRevClockSettings = {
    /**
     * It is the time when the clock starts.
     */
    startTime: new Date(2025, 3, 16, 8, 0, 0),
    // Aug 18 2025 11:45 PM
    endTime: new Date(2025, 7, 18, 23, 45, 0),
    isSecondsVisible: true,
    opacity: 1,
    isDateVisible: true
};

export const defaultFocusTimeSettings: IFocusTimeSettings = {
    tickTickCookie: '',
    dailyTargets: {
        mon: 480, // 8 hours in minutes
        tue: 480,
        wed: 480,
        thu: 480,
        fri: 480,
        sat: 240, // 4 hours on weekend
        sun: 240
    },
    userID: '',
    isTodaysTaskCalendarVisible: true,
    dharanaSutraAsString: ''
};

export const defaultInspirationSettings: IInspirationSettings = {
    inspirationalText: 'Stay focused and make every moment count.',
    isInspirationalTextVisible: true,
    inspirationalImageURL: '',
    isInspirationalImageVisible: false,
    userID: ''
};




