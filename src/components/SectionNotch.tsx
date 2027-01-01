interface SectionNotchProps {
  fill: string;
  position: 'top' | 'bottom';
  overlay?: boolean;
}

export function SectionNotch({ fill, position, overlay = true }: SectionNotchProps) {
  const isTop = position === 'top';
  const rowClass = [
    'notch-row',
    overlay ? (isTop ? 'notch-row--overlay-top' : 'notch-row--overlay-bottom') : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={rowClass} aria-hidden="true">
      <svg
        className={`notch-corner ${isTop ? 'notch-corner--flip-y' : ''}`}
        viewBox="0 0 256 256"
        fill="none"
      >
        <path d="M0 256H256C114.616 256 0 141.385 0 0V256Z" fill={fill} />
      </svg>
      <svg
        className={`notch-corner ${isTop ? 'notch-corner--flip-xy' : 'notch-corner--right'}`}
        viewBox="0 0 256 256"
        fill="none"
      >
        <path d="M0 256H256C114.616 256 0 141.385 0 0V256Z" fill={fill} />
      </svg>
    </div>
  );
}
