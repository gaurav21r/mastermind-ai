import { TabPanelProps } from './types';

export function TabPanel(props: TabPanelProps) {
    const { children, value, index, ...other } = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`ai-tabpanel-${index}`}
            aria-labelledby={`ai-tab-${index}`}
            style={{ 
                width: '100%', 
                height: '100%',
                display: value === index ? 'flex' : 'none',
                flexDirection: 'column'
            }}
            {...other}
        >
            {children}
        </div>
    );
}
