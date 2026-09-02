import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  /** 버튼 기본 배경색 (기본값: 분홍색) */
  bgClassName?: string;
  /** 글자 크기, 색상, 폰트 스타일 등 추가 커스텀 */
  textClassName?: string;
}

export default function Button({
  children = "게임 시작",
  className,
  bgClassName = "bg-[#f1788a]",
  textClassName,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "group relative inline-flex items-center justify-center overflow-hidden rounded-2xl border-[3px] border-white px-10 py-3.5 transition-transform active:scale-95",
        // 외각 네온 붉은 글로우 효과
        "shadow-[0_0_12px_rgba(255,120,150,0.8)] hover:shadow-[0_0_18px_rgba(255,120,150,1)]",
        bgClassName,
        className
      )}
      {...props}
    >
      {/* 배경 SVG: 좌/우 하프톤(도트) 패턴 */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* 하프톤 격자 패턴 정의 */}
          <pattern id="halftone" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="4" r="2" fill="#ffffff" />
          </pattern>
          {/* 좌측 마스크 */}
          <linearGradient id="left-fade" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="40%" stopColor="white" stopOpacity="0" />
          </linearGradient>
          {/* 우측 마스크 */}
          <linearGradient id="right-fade" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="40%" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id="mask-left">
            <rect width="100%" height="100%" fill="url(#left-fade)" />
          </mask>
          <mask id="mask-right">
            <rect width="100%" height="100%" fill="url(#right-fade)" />
          </mask>
        </defs>

        {/* 좌측 하단 도트 */}
        <rect width="100%" height="100%" fill="url(#halftone)" mask="url(#mask-left)" />
        {/* 우측 상단 도트 */}
        <rect width="100%" height="100%" fill="url(#halftone)" mask="url(#mask-right)" />
      </svg>

      {/* 텍스트 영역 (외곽선 및 입체 그림자 효과) */}
      <span
        className={cn(
          "relative z-10 text-2xl font-black tracking-wider text-white select-none",
          // [text-shadow]를 이용한 텍스트 검은색 테두리 및 아래쪽 입체 그림자
          "[text-shadow:-2px_-2px_0_#5a232e,2px_-2px_0_#5a232e,-2px_2px_0_#5a232e,2px_2px_0_#5a232e,0_4px_0_#5a232e]",
          textClassName
        )}
      >
        {children}
      </span>
    </button>
  );
}