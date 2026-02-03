import { useState, useCallback, useRef } from "react";
import { Tabs, Tab, Box, Drawer, IconButton, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Divider, Toolbar, Typography, Button, TextField, Stack } from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import SaveIcon from '@mui/icons-material/Save';
import DeleteIcon from '@mui/icons-material/Delete';
import ElectronWebview from "@/components/ElectronWebview";
import { TabPanel } from './TabPanel';
import { ChatTree } from './ChatTree';
import { AIService, MastermindMessage, IChatTreeItem } from './types';
import { AI_SERVICES } from './services.config';
import { generateInjectionScript, getPreloadPath } from './injection.utils';
import { StyledEngineProvider } from '@mui/material/styles';

const DRAWER_WIDTH = 280;

interface MastermindViewProps {
    chatItems?: IChatTreeItem[];
    onChange?: (chatItems: IChatTreeItem[]) => void;
    onNewFolder?: () => void;
    onSaveNewURL?: (newURL: string) => void;
    onDelete?: (chatID: string) => void;
}

const MastermindView = ({ chatItems = [], onChange, onNewFolder, onSaveNewURL, onDelete }: MastermindViewProps) => {
    const [value, setValue] = useState(0);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [currentUrl, setCurrentUrl] = useState('');
    const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
    const webviewRefs = useRef<Map<string, Element>>(new Map());

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
        
        // Update URL when tab changes
        const newService = AI_SERVICES[newValue];
        const webview = webviewRefs.current.get(newService.id) as any;
        if (webview && webview.getURL) {
            setCurrentUrl(webview.getURL());
        } else {
            setCurrentUrl(newService.url);
        }
    };

    const toggleDrawer = () => {
        setDrawerOpen(!drawerOpen);
    };

    const handleCopyUrl = () => {
        if (currentUrl) {
            navigator.clipboard.writeText(currentUrl)
                .then(() => console.log('[Mastermind] URL copied to clipboard:', currentUrl))
                .catch(err => console.error('[Mastermind] Failed to copy URL:', err));
        }
    };

    // Match URL to AI service and navigate
    const handleItemSelect = useCallback((item: { id: string; label: string; url?: string }) => {
        // Track the selected item
        setSelectedItemId(item.id);
        
        if (!item.url) {
            console.warn('[Mastermind] No URL for selected item:', item);
            return;
        }

        // Find which service matches this URL
        const serviceIndex = AI_SERVICES.findIndex(service => {
            try {
                const itemHost = new URL(item.url!).hostname;
                const serviceHost = new URL(service.url).hostname;
                return itemHost === serviceHost || itemHost.endsWith('.' + serviceHost) || serviceHost.endsWith('.' + itemHost);
            } catch (e) {
                return false;
            }
        });

        if (serviceIndex === -1) {
            console.warn('[Mastermind] No matching service for URL:', item.url);
            return;
        }

        const service = AI_SERVICES[serviceIndex];
        
        // Switch to the appropriate tab
        setValue(serviceIndex);

        // Navigate the webview to the URL
        const webview = webviewRefs.current.get(service.id) as any;
        if (webview && webview.loadURL) {
            setTimeout(() => {
                webview.loadURL(item.url);
                console.log(`[Mastermind] Navigating ${service.label} to:`, item.url);
            }, 100); // Small delay to ensure tab switch completes
        } else {
            console.warn('[Mastermind] Webview not ready for', service.id);
        }
    }, []);

    // Debug: Open DevTools for current webview
    const openCurrentDevTools = () => {
        const currentService = AI_SERVICES[value];
        const webview = webviewRefs.current.get(currentService.id);
        if (webview) {
            (webview as Element & { openDevTools: () => void }).openDevTools();
        } else {
            console.warn('[Mastermind] Webview not found for', currentService.id);
        }
    };

    // Handler for messages from webviews
    const handleWebviewMessage = useCallback((service: AIService, event: Event) => {
        const ipcEvent = event as Event & { channel: string; args: unknown[] };
        
        if (ipcEvent.channel === 'mastermind-action') {
            const data = ipcEvent.args[0] as MastermindMessage;
            console.log(`[Mastermind] Received from ${service.label}:`, data);
            
            // Handle the action based on type
            switch (data.type) {
                case 'button-click':
                    handleButtonClick(data);
                    break;
                default:
                    console.warn('[Mastermind] Unknown message type:', data.type);
            }
        }
    }, []);

    // Process button click from webview
    const handleButtonClick = (data: MastermindMessage) => {
        console.log('[Mastermind] Button clicked:', data);
        
        // TODO: Implement your logic here
        // Examples:
        // - Save conversation to database
        // - Copy content to clipboard
        // - Open in another view
        // - Trigger a workflow
        
        alert(`Captured from ${data.service}:\n${JSON.stringify(data, null, 2)}`);
    };

    // Setup webview ref and injection
    const handleWebviewRef = useCallback((service: AIService) => (webview: Element | null) => {
        if (!webview) return;
        
        // Store ref
        webviewRefs.current.set(service.id, webview);
        
        // Listen for IPC messages from webview
        const messageHandler = (event: Event) => handleWebviewMessage(service, event);
        webview.addEventListener('ipc-message', messageHandler);

        // Fallback: Listen for console messages (in case preload IPC doesn't work)
        const consoleHandler = (event: Event) => {
            const consoleEvent = event as Event & { message: string };
            if (consoleEvent.message?.startsWith('__MASTERMIND_IPC__:')) {
                try {
                    const jsonStr = consoleEvent.message.replace('__MASTERMIND_IPC__:', '');
                    const { channel, data } = JSON.parse(jsonStr);
                    if (channel === 'mastermind-action') {
                        console.log(`[Mastermind] Received via console from ${service.label}:`, data);
                        handleButtonClick(data as MastermindMessage);
                    }
                } catch (e) {
                    console.warn('[Mastermind] Failed to parse console IPC:', e);
                }
            }
        };
        webview.addEventListener('console-message', consoleHandler);

        // Listen for navigation events to update URL
        const navigationHandler = (event: Event) => {
            const navEvent = event as Event & { url: string };
            const currentService = AI_SERVICES[value];
            // Only update if this is the currently active tab
            if (currentService.id === service.id) {
                setCurrentUrl(navEvent.url);
                console.log(`[Mastermind] Navigation in ${service.label}:`, navEvent.url);
            }
        };
        
        const didNavigateHandler = (event: Event) => {
            const navEvent = event as Event & { url: string };
            const currentService = AI_SERVICES[value];
            if (currentService.id === service.id) {
                setCurrentUrl(navEvent.url);
                console.log(`[Mastermind] Full navigation in ${service.label}:`, navEvent.url);
            }
        };
        
        webview.addEventListener('did-navigate-in-page', navigationHandler);
        webview.addEventListener('did-navigate', didNavigateHandler);

        // Inject script when DOM is ready
        const domReadyHandler = () => {
            const script = generateInjectionScript(service);
            (webview as Element & { executeJavaScript: (code: string) => Promise<unknown> })
                .executeJavaScript(script)
                .catch((err: Error) => console.error(`[Mastermind] Injection failed for ${service.id}:`, err));
            
            // Update URL when webview is ready
            const currentService = AI_SERVICES[value];
            if (currentService.id === service.id) {
                const webviewElement = webview as any;
                if (webviewElement.getURL) {
                    setCurrentUrl(webviewElement.getURL());
                }
            }
        };

        webview.addEventListener('dom-ready', domReadyHandler);

        // Cleanup on unmount (handled by React)
        return () => {
            webview.removeEventListener('ipc-message', messageHandler);
            webview.removeEventListener('console-message', consoleHandler);
            webview.removeEventListener('did-navigate-in-page', navigationHandler);
            webview.removeEventListener('did-navigate', didNavigateHandler);
            webview.removeEventListener('dom-ready', domReadyHandler);
        };
    }, [handleWebviewMessage, value]);

    const preloadPath = getPreloadPath();

    return (
        <StyledEngineProvider injectFirst>
        
            <Box sx={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
                <Drawer
                    sx={{
                        width: drawerOpen ? DRAWER_WIDTH : 0,
                        flexShrink: 0,
                        '& .MuiDrawer-paper': {
                            width: DRAWER_WIDTH,
                            boxSizing: 'border-box',
                            display: 'flex',
                            flexDirection: 'column',
                            backgroundColor: '#e7f0fe',
                        },
                    }}
                    variant="persistent"
                    anchor="left"
                    open={drawerOpen}
                >
                    <Box sx={{ flexGrow: 1, overflow: 'auto' }}>
                        <ChatTree items={chatItems} onItemSelect={handleItemSelect} onChange={onChange} />
                    </Box>
                    <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
                        <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                            <Button 
                                variant="contained" 
                                onClick={onNewFolder}
                                sx={{ flex: 2 }}
                            >
                                New Folder
                            </Button>
                            <Button 
                                variant="outlined" 
                                color="error"
                                onClick={() => selectedItemId && onDelete && onDelete(selectedItemId)}
                                disabled={!selectedItemId}
                                sx={{ flex: 1, minWidth: 'auto' }}
                            >
                                <DeleteIcon />
                            </Button>
                        </Stack>
                        
                        
                        <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                            <TextField
                                value={currentUrl}
                                size="small"
                                fullWidth
                                variant="outlined"
                                slotProps={{
                                    input: {
                                        
                                        sx: { fontSize: '8px !important' }
                                    }
                                }}
                                placeholder="Current URL"
                            />
                            <IconButton size="small" color="primary" onClick={handleCopyUrl} title="Copy URL to clipboard">
                                <ContentCopyIcon fontSize="small" />
                            </IconButton>
                            <IconButton size="small" color="primary" title="Save" onClick={() => {

                                currentUrl && onSaveNewURL && onSaveNewURL(currentUrl)
                            }}>
                                <SaveIcon fontSize="small" />
                            </IconButton>
                        </Box>
                    </Box>
                </Drawer>

                {/* Main Content */}
                <Box sx={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    flexGrow: 1,
                    height: '100vh',
                    overflow: 'hidden',
                    transition: 'all 225ms cubic-bezier(0, 0, 0.2, 1) 0ms',
                }}>
                <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                    {AI_SERVICES.map((service, index) => (
                        <TabPanel key={service.label} value={value} index={index}>
                            <ElectronWebview
                                src={service.url}
                                partition={service.partition}
                                preload={preloadPath}
                                allowpopups="on"
                                webpreferences="contextIsolation=yes"
                                style={{ width: '100%', height: '100%', flex: 1 }}
                                onWebviewRef={handleWebviewRef(service)}
                            />
                        </TabPanel>
                    ))}
                </Box>
                <Box sx={{ borderTop: 1, borderColor: 'divider', display: 'flex', alignItems: 'center' }}>
                    <IconButton
                        color="inherit"
                        aria-label="open drawer"
                        onClick={toggleDrawer}
                        edge="start"
                        sx={{ ml: 1 }}
                    >
                        <MenuIcon />
                    </IconButton>
                    <Tabs 
                        value={value} 
                        onChange={handleChange} 
                        aria-label="AI services tabs"
                        variant="fullWidth"
                        sx={{ flexGrow: 1 }}
                    >
                        {AI_SERVICES.map((service, index) => (
                            <Tab 
                                key={service.label}
                                label={service.label} 
                                id={`ai-tab-${index}`}
                                aria-controls={`ai-tabpanel-${index}`}
                            />
                        ))}
                    </Tabs>
                    <Box sx={{ px: 2 }}>
                        <button 
                            onClick={openCurrentDevTools}
                            style={{ 
                                padding: '6px 12px', 
                                fontSize: '12px',
                                cursor: 'pointer',
                                background: '#1976d2',
                                color: '#fff',
                                border: 'none',
                                borderRadius: '4px',
                                fontWeight: 500
                            }}
                            title="Open DevTools for current webview"
                        >
                            🔧 DevTools
                        </button>
                    </Box>
                </Box>
                </Box>
            </Box>
        </StyledEngineProvider>
        
    )
};

export default MastermindView;