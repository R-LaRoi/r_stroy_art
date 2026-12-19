// 'use client';

// import React, { useEffect, useState } from 'react';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faCommentDots, faStar } from '@fortawesome/free-regular-svg-icons';
// import { faShare } from '@fortawesome/free-solid-svg-icons';

// interface IconProps {
//   size?: number;
//   strokeWidth?: number;
//   fill?: string;
// }

// const Pause = ({ size = 24, strokeWidth = 2, fill = 'none' }: IconProps) => (
//   <svg
//     width={size}
//     height={size}
//     viewBox="0 0 24 24"
//     fill={fill}
//     stroke="currentColor"
//     strokeWidth={strokeWidth}
//     strokeLinecap="round"
//     strokeLinejoin="round"
//   >
//     <rect x="6" y="4" width="4" height="16" rx="1" />
//     <rect x="14" y="4" width="4" height="16" rx="1" />
//   </svg>
// );

// export default function LoaderPage() {
//   const [progress, setProgress] = useState(0);
//   const [isRemoving, setIsRemoving] = useState(false);
//   const [isHidden, setIsHidden] = useState(false);

//   useEffect(() => {
//     if (progress < 100) {
//       const interval = window.setInterval(() => {
//         setProgress((current) => Math.min(current + 2, 100));
//       }, 70);

//       return () => window.clearInterval(interval);
//     }

//     setIsRemoving(true);
//     const hideTimer = window.setTimeout(() => setIsHidden(true), 700);
//     return () => window.clearTimeout(hideTimer);
//   }, [progress]);

//   if (isHidden) return null;

//   return (
//     <div
//       className="min-h-screen flex items-center justify-center"
//       style={{
//         transform: isRemoving ? 'translateY(-100vh)' : 'translateY(0)',
//         opacity: isRemoving ? 0 : 1,
//         transition: 'transform 700ms ease, opacity 700ms ease',
//       }}
//     >
//       <div
//         className="relative w-full min-h-screen overflow-hidden"
//         style={{
//           backgroundImage: "url('https://github.com/user-attachments/assets/4fae13fb-8b9d-4e70-bae7-96497993ffd5')",
//           backgroundSize: 'cover',
//           backgroundPosition: 'center center',
//         }}
//       >
//         <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/10 to-black/55" />

//         <div className="absolute inset-0 px-6 pt-6 pb-7 flex flex-col text-white">
//           <div className="flex items-center justify-between text-[18px] font-semibold">
//             {/* <span>9:41</span> */}

//           </div>

//           <div className="mt-7 flex items-center justify-between">
//             <div className="flex items-center gap-4">
//               <img
//                 src="/assets/avatar.png"
//                 alt="rachel stroy avatar"
//                 className="h-16 w-16 rounded-full object-cover"
//               />
//               <div>
//                 <h2 className="text-[22px] font-medium leading-none">Rachel Stroy </h2>
//                 <p className="mt-2 text-[15px] text-white/80">Artist</p>
//               </div>
//             </div>

//             <button className="rounded-full bg-white px-3 py-2 text-[10px] font-medium text-black">
//               Follow
//             </button>
//           </div>

//           <div className="mt-10">
//             {progress < 100 && (
//               <>
//                 <div className="h-[7px] w-full rounded-full bg-white/80 overflow-hidden">
//                   <div
//                     className="h-full rounded-full bg-[#e5ff00] transition-all duration-100 ease-linear"
//                     style={{ width: `${progress}%` }}
//                   />
//                 </div>

//                 <div className="mt-4 flex items-center justify-between text-[14px] font-semibold text-white/90">
//                   <span>Loading</span>
//                   <span>{progress}%</span>
//                 </div>
//               </>
//             )}
//           </div>

//           <div className="flex-1" />

//           <div className="absolute right-6 top-[56%] -translate-y-1/2 flex flex-col gap-4">
//             {[faCommentDots, faStar, faShare].map((icon, i) => (
//               <button
//                 key={i}
//                 className="h-[50px] w-[50px] rounded-full border border-white/30 bg-white/10 backdrop-blur-sm flex items-center justify-center text-white"
//               >
//                 <FontAwesomeIcon icon={icon} size="lg" />
//               </button>
//             ))}
//           </div>

//           <div className="pr-24">
//             <h1 className="instrument-serif-regular max-w-[290px] text-[33px] font-semibold leading-[1.08] tracking-[-0.03em]">
//               Ancestral Forms of Protection and Lineage
//             </h1>

//             <div className="mt-7 flex gap-3">
//               <span className="rounded-full border border-white/70 px-3 py-2 text-[12px] font-medium backdrop-blur-sm">
//                 #NewYork
//               </span>
//               <span className="rounded-full border border-white/70 px-3 py-2 text-[12px] font-medium backdrop-blur-sm">
//                 #ContemporaryArt
//               </span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

