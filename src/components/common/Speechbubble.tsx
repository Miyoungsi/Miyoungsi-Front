"use client";

import { motion } from "framer-motion";
import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SpeechBubbleProps {
  name: string;
  message: string;
  autoPlay?: boolean;
  onToggleAutoPlay?: () => void;
}

// 스와치에서 추출한 핑크 (225, 131, 142 / #e1838e)
const PINK_RGB = "225, 131, 142";

export default function SpeechBubble({
  name,
  message,
  autoPlay = true,
  onToggleAutoPlay,
}: SpeechBubbleProps) {
  return (
    <div
      className="relative flex flex-col"
      style={{ width: 1120, height: 228 }}
    >
      {/* 이름표 */}
      <div
        className="relative z-10 inline-flex items-stretch ml-4 mt-2 h-10"
        style={{
          // 도형 전체(사각형+SVG 꼬리) 바깥 윤곽을 따라 흰 테두리를 그림
          filter:
            "drop-shadow(1.5px 0 0 #fff) drop-shadow(-1.5px 0 0 #fff) drop-shadow(0 1.5px 0 #fff) drop-shadow(0 -1.5px 0 #fff)",
        }}
      >
        {/* 이름 텍스트 영역 (왼쪽 모서리만 둥글게) */}
        <div className="flex items-center bg-[#f27a8a] rounded-l-[10px] pl-5 pr-1 text-white font-extrabold text-xl">
          <span>{name}</span>
        </div>

        {/* 오른쪽 꼬리: 고정 크기라 텍스트 길이와 무관하게 항상 둥글게 잘림 */}
        {/* 도형과 도트 패턴을 하나의 SVG 안에서 같은 clipPath로 처리해서
            두 레이어를 따로 겹칠 때 생기던 대각선 이음선(seam)이 안 보이도록 함 */}
        <svg
          width="66"
          height="40"
          viewBox="0 0 66 40"
          className="block"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <clipPath id="badge-tail-clip">
              <path d="M0,0 L41,0 Q48,0 50.9,6.4 L63.1,33.6 Q66,40 59,40 L0,40 Z" />
            </clipPath>
          </defs>

          <g clipPath="url(#badge-tail-clip)">
            <path
              d="M0,0 L41,0 Q48,0 50.9,6.4 L63.1,33.6 Q66,40 59,40 L0,40 Z"
              fill="#f27a8a"
            />
            {/* 원본 사진처럼 위쪽은 작고 아래로 갈수록 커지는 하프톤 점 */}
            {/* 반시계 방향으로 45도 회전 + 오른쪽 아래로 살짝 이동 */}
            <g transform="translate(5, 23) rotate(-45, 40, 20)">
              <circle cx="32" cy="2" r="0.62" fill="#ffffff" />
              <circle cx="37.5" cy="2" r="0.62" fill="#ffffff" />
              <circle cx="43" cy="2" r="0.62" fill="#ffffff" />
              <circle cx="48.5" cy="2" r="0.62" fill="#ffffff" />
              <circle cx="54" cy="2" r="0.62" fill="#ffffff" />
              <circle cx="59.5" cy="2" r="0.62" fill="#ffffff" />
              <circle cx="65" cy="2" r="0.62" fill="#ffffff" />
              <circle cx="32" cy="7.5" r="0.82" fill="#ffffff" />
              <circle cx="37.5" cy="7.5" r="0.82" fill="#ffffff" />
              <circle cx="43" cy="7.5" r="0.82" fill="#ffffff" />
              <circle cx="48.5" cy="7.5" r="0.82" fill="#ffffff" />
              <circle cx="54" cy="7.5" r="0.82" fill="#ffffff" />
              <circle cx="59.5" cy="7.5" r="0.82" fill="#ffffff" />
              <circle cx="65" cy="7.5" r="0.82" fill="#ffffff" />
              <circle cx="32" cy="13" r="1.01" fill="#ffffff" />
              <circle cx="37.5" cy="13" r="1.01" fill="#ffffff" />
              <circle cx="43" cy="13" r="1.01" fill="#ffffff" />
              <circle cx="48.5" cy="13" r="1.01" fill="#ffffff" />
              <circle cx="54" cy="13" r="1.01" fill="#ffffff" />
              <circle cx="59.5" cy="13" r="1.01" fill="#ffffff" />
              <circle cx="65" cy="13" r="1.01" fill="#ffffff" />
              <circle cx="32" cy="18.5" r="1.21" fill="#ffffff" />
              <circle cx="37.5" cy="18.5" r="1.21" fill="#ffffff" />
              <circle cx="43" cy="18.5" r="1.21" fill="#ffffff" />
              <circle cx="48.5" cy="18.5" r="1.21" fill="#ffffff" />
              <circle cx="54" cy="18.5" r="1.21" fill="#ffffff" />
              <circle cx="59.5" cy="18.5" r="1.21" fill="#ffffff" />
              <circle cx="65" cy="18.5" r="1.21" fill="#ffffff" />
              <circle cx="32" cy="24" r="1.4" fill="#ffffff" />
              <circle cx="37.5" cy="24" r="1.4" fill="#ffffff" />
              <circle cx="43" cy="24" r="1.4" fill="#ffffff" />
              <circle cx="48.5" cy="24" r="1.4" fill="#ffffff" />
              <circle cx="54" cy="24" r="1.4" fill="#ffffff" />
              <circle cx="59.5" cy="24" r="1.4" fill="#ffffff" />
              <circle cx="65" cy="24" r="1.4" fill="#ffffff" />
              <circle cx="32" cy="29.5" r="1.6" fill="#ffffff" />
              <circle cx="37.5" cy="29.5" r="1.6" fill="#ffffff" />
              <circle cx="43" cy="29.5" r="1.6" fill="#ffffff" />
              <circle cx="48.5" cy="29.5" r="1.6" fill="#ffffff" />
              <circle cx="54" cy="29.5" r="1.6" fill="#ffffff" />
              <circle cx="59.5" cy="29.5" r="1.6" fill="#ffffff" />
              <circle cx="65" cy="29.5" r="1.6" fill="#ffffff" />
              <circle cx="32" cy="35" r="1.79" fill="#ffffff" />
              <circle cx="37.5" cy="35" r="1.79" fill="#ffffff" />
              <circle cx="43" cy="35" r="1.79" fill="#ffffff" />
              <circle cx="48.5" cy="35" r="1.79" fill="#ffffff" />
              <circle cx="54" cy="35" r="1.79" fill="#ffffff" />
              <circle cx="59.5" cy="35" r="1.79" fill="#ffffff" />
              <circle cx="65" cy="35" r="1.79" fill="#ffffff" />
            </g>
          </g>
        </svg>
      </div>

      {/* 대화창 본문 */}
      <div
        className="relative -mt-3 flex-1 rounded-2xl pt-5 pb-4 pl-6 pr-16"
        style={{
          // 바닥에 핑크를 깔고, 그 위에 흰색을 얹어서 오른쪽으로 갈수록
          // "흰색 자체"가 투명해지며 핑크가 드러나는 방식.
          // (핑크의 알파를 올리는 게 아니라 흰색의 알파를 내리는 것 — 이래야 오른쪽으로 갈수록
          // 실제로 더 "투명해지는" 흰 레이어가 됨)
          backgroundImage:
            "linear-gradient(90deg, rgba(255,255,255,1) 0%, rgba(255,255,255,1) 60%, rgba(255,255,255,0) 100%)",
          backgroundColor: `rgb(${PINK_RGB})`,
        }}
      >
        <p className="text-[#e1838e] font-semibold text-base leading-relaxed">
          {message}
        </p>

        {/* Auto 재생 버튼 */}
        <button
          type="button"
          onClick={onToggleAutoPlay}
          className="absolute top-4 right-5 flex flex-col items-center justify-center w-10 h-10 rounded-full border-2 border-[#3a3a3a] bg-white/60 hover:bg-white transition-colors"
        >
          <svg
            width="10"
            height="10"
            viewBox="0 0 10 10"
            fill="none"
            className="mb-[1px]"
          >
            <path d="M1 0.5L9 5L1 9.5V0.5Z" fill="#3a3a3a" />
          </svg>
          <span className="text-[7px] font-bold text-[#3a3a3a] leading-none tracking-tight">
            {autoPlay ? "Auto" : "Off"}
          </span>
        </button>
      </div>
    </div>
  );
}

/* 사용 예시
<SpeechBubble
  name="성민규"
  message="나는 너무 똑똑해서 머리를 똑똑하고 두드리면 똑똑소리남"
/>
*/