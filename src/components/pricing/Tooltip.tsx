"use client";

import React, { useState, ReactNode } from "react";
import { createPortal } from "react-dom";

interface TooltipProps {
  content: string;
  children: ReactNode;
  offset?: number;
  margin?: number;
  className?: string;
  bgColor?: string;
}

const TOOLTIP_WIDTH_DESKTOP = 315;
const TOOLTIP_WIDTH_MOBILE = 240;

const Tooltip: React.FC<TooltipProps> = ({
  content,
  children,
  offset = 60,
  margin = 8,
  className = "",
  bgColor = "bg-white/65",
}) => {
  const [visible, setVisible] = useState(false);
  const [pos, setPos] = useState({
    left: 0,
    top: 0,
    width: TOOLTIP_WIDTH_DESKTOP,
  });

  const showTooltip = (
    e: React.MouseEvent<HTMLSpanElement> | React.TouchEvent<HTMLSpanElement>
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const scrollX = window.scrollX || window.pageXOffset;
    const scrollY = window.scrollY || window.pageYOffset;
    const { innerWidth, innerHeight } = window;

    const isMobile = innerWidth <= 480;
    const tooltipWidth = isMobile
      ? TOOLTIP_WIDTH_MOBILE
      : TOOLTIP_WIDTH_DESKTOP;

    // Position X
    let left = rect.right + scrollX - 8;
    if (left + tooltipWidth > innerWidth) {
      left = Math.max(innerWidth - tooltipWidth - 8, 8);
    }
    if (left < 0) left = 8;

    // Position Y (above or below)
    const aboveTop = rect.top + scrollY - offset;
    const belowTop = rect.bottom + scrollY + margin;
    const fitsAbove = rect.top > offset;
    let top = fitsAbove ? aboveTop : belowTop;

    // Prevent overflow
    if (top + 60 > scrollY + innerHeight) {
      top = Math.max(scrollY + innerHeight - 80, scrollY + 8);
    }
    if (top < scrollY) top = scrollY + 8;

    setPos({ left, top, width: tooltipWidth });
    setVisible(true);
  };

  const hideTooltip = () => setVisible(false);

  return (
    <span
      className={`relative inline-flex cursor-pointer ${className}`}
      onMouseEnter={showTooltip}
      onMouseLeave={hideTooltip}
      onTouchStart={showTooltip}
      onTouchEnd={hideTooltip}
    >
      {children}

      {visible &&
        createPortal(
          <p
            className={`${bgColor} rounded-xl  border border-lime text-secondary font-normal text-sm p-4 text-start backdrop-blur-lg z-[999999] pointer-events-none`}
            style={{
              position: "absolute",
              left: pos.left,
              top: pos.top,
              minWidth: pos.width,
              maxWidth: pos.width,
              width: "100%",
              transition: "top 0.09s",
              boxSizing: "border-box",
            }}
          >
            {content}
          </p>,
          document.body
        )}
    </span>
  );
};

export default Tooltip;
