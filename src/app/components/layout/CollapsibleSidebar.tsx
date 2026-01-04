/**
 * 📂 COLLAPSIBLE SIDEBAR - DESKTOP ONLY
 * Chamet-style sidebar with smooth collapse animation
 * Hidden on mobile/tablet, shown only on desktop
 */

import React, { useState, ReactNode } from 'react';
import { ChevronLeft, ChevronRight, ChevronDown, LucideIcon } from 'lucide-react';
import { useResponsive } from '../../hooks/useResponsive';
import { useColors } from '../../hooks/useColors';
import { ResponsiveBodyText, ResponsiveCaption } from '../typography/ResponsiveText';
import { motion, AnimatePresence } from 'motion/react';

export interface SidebarMenuItem {
  icon: LucideIcon;
  label: string;
  path: string;
  badge?: number;
  children?: SidebarMenuItem[];
  onClick?: () => void;
}

interface CollapsibleSidebarProps {
  items: SidebarMenuItem[];
  logo?: ReactNode;
  footer?: ReactNode;
  defaultCollapsed?: boolean;
  activePath?: string;
  onNavigate?: (path: string) => void;
}

export function CollapsibleSidebar({
  items,
  logo,
  footer,
  defaultCollapsed = false,
  activePath = '',
  onNavigate
}: CollapsibleSidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed);
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const { isDesktop } = useResponsive();
  const colors = useColors();

  // Hide on mobile/tablet - show only on desktop
  if (!isDesktop) return null;

  const toggleExpanded = (path: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(path)) {
      newExpanded.delete(path);
    } else {
      newExpanded.add(path);
    }
    setExpandedItems(newExpanded);
  };

  const handleItemClick = (item: SidebarMenuItem) => {
    if (item.children && item.children.length > 0) {
      toggleExpanded(item.path);
    } else {
      if (item.onClick) {
        item.onClick();
      } else if (onNavigate) {
        onNavigate(item.path);
      }
    }
  };

  const isActive = (path: string) => activePath === path;

  return (
    <motion.div
      className="relative h-full border-r flex flex-col"
      style={{
        background: colors.background.secondary,
        borderColor: colors.border.medium
      }}
      initial={false}
      animate={{
        width: isCollapsed ? 80 : 280
      }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      {/* Toggle Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute top-4 -right-3 w-6 h-6 rounded-full flex items-center justify-center z-10 shadow-lg transition-transform hover:scale-110"
        style={{
          background: colors.gradients.primary
        }}
      >
        {isCollapsed ? (
          <ChevronRight className="w-3 h-3 text-white" />
        ) : (
          <ChevronLeft className="w-3 h-3 text-white" />
        )}
      </button>

      {/* Logo */}
      {logo && (
        <div 
          className={`
            p-6 border-b
            ${isCollapsed ? 'flex justify-center' : ''}
          `}
          style={{ borderColor: colors.border.medium }}
        >
          <AnimatePresence mode="wait">
            {isCollapsed ? (
              <motion.div
                key="collapsed-logo"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-xl font-bold"
              >
                S
              </motion.div>
            ) : (
              <motion.div
                key="expanded-logo"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {logo}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Menu Items */}
      <div className="flex-1 overflow-y-auto py-4 scrollbar-hide">
        {items.map((item) => (
          <SidebarItem
            key={item.path}
            item={item}
            isCollapsed={isCollapsed}
            isActive={isActive(item.path)}
            isExpanded={expandedItems.has(item.path)}
            onToggleExpanded={() => toggleExpanded(item.path)}
            onClick={handleItemClick}
            activePath={activePath}
          />
        ))}
      </div>

      {/* Footer */}
      {footer && (
        <div 
          className={`
            p-4 border-t
            ${isCollapsed ? 'flex justify-center' : ''}
          `}
          style={{ borderColor: colors.border.medium }}
        >
          {footer}
        </div>
      )}
    </motion.div>
  );
}

/**
 * Individual Sidebar Menu Item
 */
interface SidebarItemProps {
  item: SidebarMenuItem;
  isCollapsed: boolean;
  isActive: boolean;
  isExpanded: boolean;
  onToggleExpanded: () => void;
  depth?: number;
  onClick?: (item: SidebarMenuItem) => void;
  activePath?: string;
}

function SidebarItem({
  item,
  isCollapsed,
  isActive,
  isExpanded,
  onToggleExpanded,
  depth = 0,
  onClick,
  activePath = ''
}: SidebarItemProps) {
  const colors = useColors();
  
  const hasChildren = item.children && item.children.length > 0;

  return (
    <div className="px-2">
      {/* Main Item */}
      <div
        onClick={() => {
          if (onClick) {
            onClick(item);
          }
        }}
        className={`
          flex items-center gap-3 rounded-lg transition-all mb-1
          ${isCollapsed ? 'justify-center p-3' : 'px-4 py-3'}
          ${isActive 
            ? '' 
            : 'hover:bg-purple-500/10'
          }
        `}
        style={{
          background: isActive ? colors.gradients.primary : 'transparent',
          marginLeft: `${depth * 16}px`
        }}
      >
        {/* Icon */}
        <item.icon 
          className="w-5 h-5 flex-shrink-0" 
          style={{ color: isActive ? '#fff' : colors.text.secondary }}
        />

        {/* Label & Badge */}
        {!isCollapsed && (
          <AnimatePresence>
            <motion.div
              className="flex-1 flex items-center justify-between overflow-hidden"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              <ResponsiveBodyText
                variant="default"
                className={`truncate ${isActive ? 'text-white font-semibold' : ''}`}
                style={{ color: isActive ? '#fff' : colors.text.primary }}
              >
                {item.label}
              </ResponsiveBodyText>

              {/* Badge */}
              {item.badge !== undefined && item.badge > 0 && (
                <span 
                  className="px-2 py-0.5 rounded-full text-xs font-bold"
                  style={{
                    background: colors.status.error,
                    color: '#fff'
                  }}
                >
                  {item.badge > 99 ? '99+' : item.badge}
                </span>
              )}

              {/* Expand Arrow */}
              {hasChildren && (
                <motion.div
                  animate={{ rotate: isExpanded ? 90 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronRight 
                    className="w-4 h-4" 
                    style={{ color: colors.text.tertiary }}
                  />
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* Children (Submenu) */}
      {hasChildren && !isCollapsed && (
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              {item.children!.map((child) => (
                <ChildItem
                  key={child.path}
                  child={child}
                  depth={depth}
                  onClick={onClick}
                  activePath={activePath}
                  colors={colors}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {/* Tooltip for collapsed state */}
      {isCollapsed && (
        <div className="absolute left-full ml-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap">
          {item.label}
          {item.badge !== undefined && item.badge > 0 && (
            <span className="ml-2 px-2 py-0.5 bg-red-500 rounded-full text-xs font-bold">
              {item.badge}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * Child Sidebar Menu Item
 */
interface ChildItemProps {
  child: SidebarMenuItem;
  depth: number;
  onClick?: (item: SidebarMenuItem) => void;
  activePath: string;
  colors: any;
}

function ChildItem({
  child,
  depth,
  onClick,
  activePath,
  colors
}: ChildItemProps) {
  const childActive = activePath === child.path;

  return (
    <div
      key={child.path}
      onClick={() => {
        if (onClick) {
          onClick(child);
        }
      }}
      className={`
        flex items-center gap-3 px-4 py-2 rounded-lg transition-all mb-1
        ${childActive ? '' : 'hover:bg-purple-500/10'}
      `}
      style={{
        background: childActive ? colors.rgba(colors.primary[500], 0.2) : 'transparent',
        marginLeft: `${(depth + 1) * 16}px`
      }}
    >
      <child.icon 
        className="w-4 h-4 flex-shrink-0" 
        style={{ color: childActive ? colors.primary[400] : colors.text.tertiary }}
      />
      <ResponsiveBodyText
        variant="small"
        className={`truncate ${childActive ? 'font-semibold' : ''}`}
        style={{ color: childActive ? colors.primary[300] : colors.text.secondary }}
      >
        {child.label}
      </ResponsiveBodyText>
    </div>
  );
}

/**
 * Sidebar Divider
 */
export function SidebarDivider({ label }: { label?: string }) {
  const colors = useColors();

  return (
    <div className="px-4 py-2">
      {label ? (
        <ResponsiveCaption muted className="uppercase tracking-wider">
          {label}
        </ResponsiveCaption>
      ) : (
        <div 
          className="h-px" 
          style={{ background: colors.border.light }}
        />
      )}
    </div>
  );
}