import React from 'react';

export interface InlineConfigurationPopoverContextType {
  onClose?: () => void;
  fallbackFocusRef?: React.RefObject<HTMLElement | null>;
  closeOnBlur?: boolean;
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
