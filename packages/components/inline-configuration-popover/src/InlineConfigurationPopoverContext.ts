import React from 'react';

export interface InlineConfigurationPopoverContextType {
  isOpen: boolean;
  onClose?: () => void;
  fallbackFocusRef?: React.RefObject<HTMLElement | null>;
}

export const InlineConfigurationPopoverContext =
  React.createContext<InlineConfigurationPopoverContextType | null>(null);

export function useInlineConfigurationPopoverContext(componentName: string) {
  const context = React.useContext(InlineConfigurationPopoverContext);
  if (!context) {
    throw new Error(
      `${componentName} must be used within an InlineConfigurationPopover`,
    );
  }
  return context;
}

/**
 * Gives components rendered inside `InlineConfigurationPopover` its open
 * state and a `close` function, which calls the root's `onClose`.
 */
export function useInlineConfigurationPopover() {
  const { isOpen, onClose } = useInlineConfigurationPopoverContext(
    'useInlineConfigurationPopover',
  );
  return { isOpen, close: () => onClose?.() };
}
