import { useState, useMemo } from 'react';
import { RichTreeViewPro } from '@mui/x-tree-view-pro/RichTreeViewPro';
import { useRichTreeViewProApiRef } from '@mui/x-tree-view-pro';
import { TreeItem, TreeItemProps } from '@mui/x-tree-view-pro';
import { useTreeItemUtils } from '@mui/x-tree-view-pro';
import { Box, Typography } from '@mui/material';
import FolderIcon from '@mui/icons-material/Folder';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ChatIcon from '@mui/icons-material/Chat';
import SearchIcon from '@mui/icons-material/Search';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { IChatTreeItem } from './types';
import { AI_SERVICES } from './services.config';

interface TreeViewBaseItem {
    id: string;
    label: string;
    url?: string;
    children?: TreeViewBaseItem[];
}

// Get service icon based on URL hostname
const getServiceIcon = (url: string | undefined) => {
    if (!url || url.trim() === '') {
        return FolderIcon;
    }
    
    try {
        const hostname = new URL(url).hostname.toLowerCase();
        
        // Match hostname against AI services
        const service = AI_SERVICES.find(s => {
            const serviceHostname = new URL(s.url).hostname.toLowerCase();
            return hostname.includes(serviceHostname) || serviceHostname.includes(hostname);
        });
        
        if (service) {
            switch (service.id) {
                case 'chatgpt':
                    return ChatIcon;
                case 'perplexity':
                    return SearchIcon;
                case 'claude':
                    return SmartToyIcon;
                case 'gemini':
                    return AutoAwesomeIcon;
                default:
                    return ChatIcon;
            }
        }
    } catch (e) {
        // Invalid URL, but still treat as chat
        return ChatIcon;
    }
    
    return ChatIcon;
};

// Custom TreeItem component with conditional icons
const CustomTreeItem = (props: TreeItemProps) => {
    const { publicAPI } = useTreeItemUtils({
        itemId: props.itemId,
        children: props.children,
    });
    
    // Get the item from the tree using the publicAPI
    const item = publicAPI.getItem(props.itemId) as TreeViewBaseItem;
    
    // Check if this is a folder (no url or blank url)
    const isFolder = !item?.url || item.url.trim() === '';
    
    // Only set icon for non-folders (chats) - folders use default expand/collapse carets
    if (isFolder) {
        return <TreeItem {...props} />;
    }
    
    const IconComponent = getServiceIcon(item?.url);
    
    return (
        <TreeItem
            {...props}
            slots={{
                icon: IconComponent,
            }}
        />
    );
};

// Convert flat structure to nested tree structure
const buildTree = (flatData: IChatTreeItem[]): TreeViewBaseItem[] => {
    flatData = flatData || [];
    const itemMap = new Map<string, TreeViewBaseItem>();
    const rootItems: TreeViewBaseItem[] = [];

    // Create all items first
    flatData.forEach(item => {
        itemMap.set(item.id, {
            id: item.id,
            label: item.prompt,
            url: item.url,
            children: []
        });
    });

    // Build tree structure
    flatData.forEach(item => {
        const treeItem = itemMap.get(item.id)!;
        if (item.parentID === 'root') {
            rootItems.push(treeItem);
        } else {
            const parent = itemMap.get(item.parentID);
            if (parent) {
                if (!parent.children) {
                    parent.children = [];
                }
                parent.children.push(treeItem);
            }
        }
    });

    // // Clean up empty children arrays - but keep empty arrays for folders (no url)
    // // so they still show expand/collapse icons
    // const cleanTree = (items: TreeViewBaseItem[]) => {
    //     items.forEach(item => {
    //         const isFolder = !item.url || item.url.trim() === '';
    //         if (item.children && item.children.length === 0 && !isFolder) {
    //             // Only delete empty children for non-folders (chats)
    //             delete item.children;
    //         } else if (item.children && item.children.length > 0) {
    //             cleanTree(item.children);
    //         }
    //         // Folders keep their empty children array to remain expandable
    //     });
    // };
    // cleanTree(rootItems);

    return rootItems;
};

// Convert nested tree back to flat format
const flattenTree = (treeItems: TreeViewBaseItem[], parentID: string = 'root'): IChatTreeItem[] => {
    const flatItems: IChatTreeItem[] = [];
    
    treeItems.forEach(item => {
        flatItems.push({
            id: item.id,
            prompt: item.label,
            url: item.url || '',
            parentID: parentID
        });
        
        if (item.children && item.children.length > 0) {
            flatItems.push(...flattenTree(item.children, item.id));
        }
    });
    
    return flatItems;
};

interface ChatTreeProps {
    items: IChatTreeItem[];
    onItemClick?: (item: TreeViewBaseItem) => void;
    onItemSelect?: (item: TreeViewBaseItem) => void;
    onChange?: (flatItems: IChatTreeItem[]) => void;
}

/**
 * ChatTree component displays a hierarchical tree view with drag-and-drop reordering.
 * 
 * Tree structure rules:
 * - Items with a non-null, non-blank `url` property are treated as leaves (cannot have children)
 * - Items without a `url` (or with blank `url`) are folders that can contain children
 * 
 * Drag-and-drop rules:
 * - Only folders can be drop targets (accept children)
 * - Only folders can be dropped at the root level
 * - Leaves (items with URLs) cannot be dropped at root and cannot accept children
 */
export const ChatTree = ({ items, onItemClick, onItemSelect, onChange }: ChatTreeProps) => {
    const apiRef = useRichTreeViewProApiRef();

    // Initial items - only used for first render, tree manages its own state internally
    const initialItems = useMemo(() => buildTree(items), [items]);

    
    const handleItemLabelChange = (itemId: string, newLabel: string) => {
        console.log(`Item ${itemId} label changed to: ${newLabel}`);
        
        if (onChange) {
            // Manually update the label in the tree since getItemTree() doesn't reflect the change yet
            const updateLabelInTree = (items: TreeViewBaseItem[]): TreeViewBaseItem[] => {
                return items.map(item => {
                    if (item.id === itemId) {
                        return { ...item, label: newLabel };
                    }
                    if (item.children && item.children.length > 0) {
                        return { ...item, children: updateLabelInTree(item.children) };
                    }
                    return item;
                });
            };

            const currentTree = apiRef.current!.getItemTree() as TreeViewBaseItem[];
            const updatedTree = updateLabelInTree(currentTree);
            const flatItems = flattenTree(updatedTree);
            onChange(flatItems);
        }
    };

    const handleItemPositionChange = (params: {
        itemId: string;
        oldPosition: { parentId: string | null; index: number };
        newPosition: { parentId: string | null; index: number };
    }) => {
        console.log('Item position changed:', params);
        
        // You can access the new tree structure via the API
        // The tree updates itself internally - no need to update state manually
        setTimeout(() => {
            const newTree = apiRef.current!.getItemTree();
            console.log('New tree structure after drag and drop:', JSON.stringify(newTree, null, 2));
            
            // Convert tree back to flat format and call onChange
            if (onChange) {
                console.log('OnChange');
                console.log('newTree', newTree);
                console.log('flatItems', flattenTree(newTree as TreeViewBaseItem[]));
                const flatItems = flattenTree(newTree as TreeViewBaseItem[]);
                onChange(flatItems);
            }
        }, 0);
    };

    const handleItemClick = (event: React.MouseEvent, itemId: string) => {
        if (onItemClick) {
            const item = apiRef.current?.getItem(itemId) as TreeViewBaseItem | undefined;
            if (item) {
                onItemClick(item);
            }
        }
    };

    const handleItemSelectionToggle = (event: React.SyntheticEvent | null, itemId: string, isSelected: boolean) => {
        
        if (onItemSelect && isSelected) {
            const item = apiRef.current?.getItem(itemId) as TreeViewBaseItem | undefined;
            if (item) {
                onItemSelect(item);
            }
        }
    };

    return (
        
        <Box sx={{ flexGrow: 1, minHeight: 0, overflowY: 'auto' }}>
            <RichTreeViewPro
                apiRef={apiRef}
                items={initialItems}
                defaultExpandedItems={['1', '3']}
                isItemEditable
                itemsReordering
                slots={{
                    item: CustomTreeItem,
                    collapseIcon: ExpandMoreIcon,
                    expandIcon: ChevronRightIcon,
                }}
                onItemLabelChange={handleItemLabelChange}
                onItemPositionChange={handleItemPositionChange}
                onItemClick={handleItemClick}
                onItemSelectionToggle={handleItemSelectionToggle}
                canMoveItemToNewPosition={(evt) => {
                    // Get the item being moved
                    const movingItem = apiRef.current?.getItem(evt.itemId) as TreeViewBaseItem | undefined;
                    
                    // Check if item being moved is a folder (no url or blank url)
                    const isMovingItemFolder = !movingItem?.url || movingItem.url.trim() === '';
                    
                    // Dropping at root level - only folders can be dropped at root
                    if (evt.newPosition.parentId === null) {
                        return isMovingItemFolder;
                    }
                    
                    // Dropping into another item - target must be a folder (no url or blank url)
                    const parentItem = apiRef.current?.getItem(evt.newPosition.parentId) as TreeViewBaseItem | undefined;
                    const isParentFolder = !parentItem?.url || parentItem.url.trim() === '';
                    
                    return isParentFolder;
                }}
            />
        </Box>

    );
};