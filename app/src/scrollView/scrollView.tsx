// 'use client';

// import React, { useEffect, useRef } from 'react';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faCommentDots, faStar } from '@fortawesome/free-regular-svg-icons';
// import { faShare, faXmark } from '@fortawesome/free-solid-svg-icons';
// import type { Post } from '../mainBody/MobileHero';

// export interface ScrollViewProps {
//   posts: Post[];
//   startIndex: number;
//   onClose: () => void;
// }

// export function ScrollView({ posts, startIndex, onClose }: ScrollViewProps) {
//   const containerRef = useRef<HTMLDivElement>(null);
//   const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

//   useEffect(() => {
//     const target = itemRefs.current[startIndex];
//     if (target) {
//       target.scrollIntoView({ behavior: 'auto', block: 'start' });
//     }
//     document.body.style.overflow = 'hidden';
//     return () => {
//       document.body.style.overflow = '';
//     };
//   }, [startIndex]);

//   useEffect(() => {
//     const handleKeyDown = (e: KeyboardEvent) => {
//       if (e.key === 'Escape') onClose();
//     };
//     window.addEventListener('keydown', handleKeyDown);
//     return () => window.removeEventListener('keydown', handleKeyDown);
//   }, [onClose]);

//   return (
//     <div className="fixed inset-0 z-[1000] bg-black">
//       <button
//         onClick={onClose}
//         aria-label="close"
//         className="absolute right-6 top-6 z-[1001] h-9 w-9 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white"
//       >
//         <FontAwesomeIcon icon={faXmark} size="lg" />
//       </button>

//       <div
//         ref={containerRef}
//         className="h-screen w-full overflow-x-scroll overflow-y-hidden flex snap-x snap-mandatory scrollbar-none"
//         style={{ scrollSnapType: 'x mandatory' }}
//       >
//         {posts.map((post, i) => (
//           <div
//             key={i}
//             ref={(el) => {
//               itemRefs.current[i] = el;
//             }}
//             className="relative h-screen w-full flex-shrink-0 snap-start overflow-hidden"
//             style={{
//               backgroundImage: post.thumbnail ? `url('${post.thumbnail}')` : undefined,
//               backgroundSize: 'cover',
//               backgroundPosition: 'center center',
//             }}
//           >
//             <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/10 to-black/55" />

//             <div className="absolute inset-0 px-6 pt-6 pb-7 flex flex-col text-white">
//               <div className="flex items-center justify-between text-[18px] font-semibold" />

//               <div className="flex-1" />

//               <div className="absolute right-6 top-[56%] -translate-y-1/2 flex flex-col gap-4">
//                 {[faCommentDots, faStar, faShare].map((icon, idx) => (
//                   <button
//                     key={idx}
//                     className="h-[50px] w-[50px] rounded-full border border-white/30 bg-white/10 backdrop-blur-sm flex items-center justify-center text-white"
//                   >
//                     <FontAwesomeIcon icon={icon} size="lg" />
//                   </button>
//                 ))}
//               </div>

//               <div className="pr-24">
//                 <h1 className="instrument-serif-regular max-w-[290px] text-[33px] font-semibold leading-[1.08] tracking-[-0.03em]">
//                   {post.alt || `Post ${i + 1}`}
//                 </h1>

//                 <div className="mt-7 flex gap-3">
//                   <span className="rounded-full border border-white/70 px-3 py-2 text-[12px] font-medium backdrop-blur-sm">
//                     #NewYork
//                   </span>
//                   <span className="rounded-full border border-white/70 px-3 py-2 text-[12px] font-medium backdrop-blur-sm">
//                     #ContemporaryArt
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default ScrollView;