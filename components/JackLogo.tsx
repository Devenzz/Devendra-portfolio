import React from 'react';

/** BLOO, the AI assistant's mascot. Bobs gently while BLOO is thinking. */
const JackLogo: React.FC<{ size?: number; active?: boolean; className?: string }> = ({
  size = 32,
  active = false,
  className = '',
}) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src="/bloo.png"
    alt=""
    aria-hidden="true"
    width={size}
    height={size}
    draggable={false}
    className={`bloo-logo inline-block flex-shrink-0 select-none object-contain ${active ? 'bloo-logo--active' : ''} ${className}`}
    style={{ width: size, height: size }}
  />
);

export default JackLogo;
