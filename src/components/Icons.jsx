function icon(name) {
  return function Icon({ size = '1em', weight = 'regular', ...props }) {
    return <svg width={size} height={size} viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
      <use href={'/assets/interface-icons.svg#' + name + '-' + weight} />
    </svg>;
  };
}

export const ArrowDownIcon = icon('ArrowDown');
export const ArrowLeftIcon = icon('ArrowLeft');
export const ArrowRightIcon = icon('ArrowRight');
export const ArrowsClockwiseIcon = icon('ArrowsClockwise');
export const ArrowUpIcon = icon('ArrowUp');
export const ArrowUpRightIcon = icon('ArrowUpRight');
export const ChatsCircleIcon = icon('ChatsCircle');
export const CheckIcon = icon('Check');
export const CodeBlockIcon = icon('CodeBlock');
export const CompassIcon = icon('Compass');
export const CopyIcon = icon('Copy');
export const CpuIcon = icon('Cpu');
export const DeviceMobileIcon = icon('DeviceMobile');
export const EarIcon = icon('Ear');
export const ListIcon = icon('List');
export const PauseIcon = icon('Pause');
export const PencilSimpleIcon = icon('PencilSimple');
export const PhoneIcon = icon('Phone');
export const PlayIcon = icon('Play');
export const PlusIcon = icon('Plus');
export const StackIcon = icon('Stack');
export const XIcon = icon('X');
