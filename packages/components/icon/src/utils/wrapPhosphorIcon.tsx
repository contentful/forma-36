import React from 'react';
import type {
  Icon as PhosphorIcon,
  IconWeight as PhosphorIconWeight,
  IconProps as PhosphorIconProps,
} from '@phosphor-icons/react';
import { Icon, sizes } from '../Icon.js';
import type { IconSize } from '../types.js';
import type { GeneratedIconProps } from './generateIconComponent.js';
import type { MappedOmit } from '@contentful/f36-core';

type IconWeight = Extract<PhosphorIconWeight, 'duotone'>;

type PhosphorSvgProps = PhosphorIconProps & {
  iconColor: string;
  iconSize: IconSize;
};

// Unfortunately we have to pass props directly to the Phosphor icon
export function wrapPhosphorIcon(PhosphorIcon: PhosphorIcon) {
  // `Icon` renders whatever is passed to `as` as a React component type.
  // It must keep the same identity across renders: a new function on every
  // render makes React unmount and remount the `<svg>`, which drops clicks
  // when the icon re-renders between mousedown and mouseup (e.g. when a
  // Tooltip opens on a button that contains the icon).
  // `color` and `size` therefore travel as props instead of being closed over.
  const PhosphorSvg = ({
    iconColor,
    iconSize,
    ...phosphorProps
  }: PhosphorSvgProps) => (
    <PhosphorIcon {...phosphorProps} color={iconColor} size={sizes[iconSize]} />
  );

  const Component = ({
    color = 'currentColor',
    size = 'medium',
    ...props
  }: MappedOmit<GeneratedIconProps, 'isActive'> & { weight?: IconWeight }) => {
    return (
      <Icon
        {...props}
        size={size}
        color={color}
        // Icon renders the component on the `as` prop with its own props
        // then we pass the props to the PhosphorIcon component
        as={PhosphorSvg}
        iconColor={color}
        iconSize={size}
      />
    );
  };

  return Component;
}
