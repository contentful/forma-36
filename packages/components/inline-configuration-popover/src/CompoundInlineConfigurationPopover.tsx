import { InlineConfigurationPopover as OriginalInlineConfigurationPopover } from './InlineConfigurationPopover';
import { InlineConfigurationPopoverTriggerButton } from './InlineConfigurationPopoverTriggerButton/InlineConfigurationPopoverTriggerButton';
import { InlineConfigurationPopoverAnchor } from './InlineConfigurationPopoverAnchor/InlineConfigurationPopoverAnchor';
import { InlineConfigurationPopoverContent } from './InlineConfigurationPopoverContent/InlineConfigurationPopoverContent';

type CompoundInlineConfigurationPopover =
  typeof OriginalInlineConfigurationPopover & {
    TriggerButton: typeof InlineConfigurationPopoverTriggerButton;
    Anchor: typeof InlineConfigurationPopoverAnchor;
    Content: typeof InlineConfigurationPopoverContent;
  };

export const InlineConfigurationPopover =
  OriginalInlineConfigurationPopover as CompoundInlineConfigurationPopover;
InlineConfigurationPopover.TriggerButton =
  InlineConfigurationPopoverTriggerButton;
InlineConfigurationPopover.Anchor = InlineConfigurationPopoverAnchor;
InlineConfigurationPopover.Content = InlineConfigurationPopoverContent;
