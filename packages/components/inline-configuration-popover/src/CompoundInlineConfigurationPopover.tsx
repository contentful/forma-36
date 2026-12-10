import { InlineConfigurationPopover as OriginalInlineConfigurationPopover } from './InlineConfigurationPopover';
import { InlineConfigurationPopoverTrigger } from './InlineConfigurationPopoverTrigger/InlineConfigurationPopoverTrigger';
import { InlineConfigurationPopoverAnchor } from './InlineConfigurationPopoverAnchor/InlineConfigurationPopoverAnchor';
import { InlineConfigurationPopoverContent } from './InlineConfigurationPopoverContent/InlineConfigurationPopoverContent';

type CompoundInlineConfigurationPopover =
  typeof OriginalInlineConfigurationPopover & {
    Trigger: typeof InlineConfigurationPopoverTrigger;
    Anchor: typeof InlineConfigurationPopoverAnchor;
    Content: typeof InlineConfigurationPopoverContent;
  };

export const InlineConfigurationPopover =
  OriginalInlineConfigurationPopover as CompoundInlineConfigurationPopover;
InlineConfigurationPopover.Trigger = InlineConfigurationPopoverTrigger;
InlineConfigurationPopover.Anchor = InlineConfigurationPopoverAnchor;
InlineConfigurationPopover.Content = InlineConfigurationPopoverContent;
