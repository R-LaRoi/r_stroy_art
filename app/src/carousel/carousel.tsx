// "use client"

// import { motion, AnimatePresence } from "framer-motion"
// import Image from "next/image"
// import { useCallback, useEffect, useMemo, useRef, useState } from "react"

// export const thirtyThousand = [
//   "https://github.com/user-attachments/assets/998cfae0-7e33-4034-b021-9dbdd99a2803",
//   "https://github.com/user-attachments/assets/40319234-1c30-42a8-95cf-a318a140d2c6",
//   "https://github.com/user-attachments/assets/59d304fb-8cfe-4f59-b3c7-0e9f3f4fbd3d",
//   "https://github.com/user-attachments/assets/57dcc9b7-e3e5-4377-9453-1b1749967ca2",
//   "https://github.com/user-attachments/assets/e0068bcc-1a89-4947-92c5-0d3c65cfe3e8",
//   "https://github.com/user-attachments/assets/4f4a70be-f4a1-4171-8163-e4d1356ccf53",
//   "https://github.com/user-attachments/assets/f07d2399-06e8-4ea0-8583-878abbe5cba5",
//   "https://github.com/user-attachments/assets/083c8ee3-eac9-4874-ac14-3bee29776486",
//   "https://github.com/user-attachments/assets/b983f1e7-d1dc-4e70-8a87-6607e126d193",
//   "https://github.com/user-attachments/assets/7913fe2c-32d0-4bec-a873-61a6ef807435",
//   "https://github.com/user-attachments/assets/87f16164-bf29-448b-990e-851d0c3b0a17",
//   "https://github.com/user-attachments/assets/ea073580-1f81-4013-8a44-b98144e4d799",
// ]

// type CarouselItem = {
//   src: string
//   title?: string
//   subtitle?: string
//   year?: string
// }

// const items: CarouselItem[] = thirtyThousand.map((src, i) => ({
//   src,
//   title: "THIRTY THOUSAND FIVE SIXTY TWO",
//   subtitle: "CHARCOAL ON PAPER",
//   year: "2020",
// }))

// const wrap = (index: number, length: number) => {
//   if (length === 0) return 0
//   return ((index % length) + length) % length
// }

// const getOffset = (i: number, active: number, length: number) => {
//   const raw = i - active
//   const alt =
//     raw > 0 ? raw - length : raw < 0 ? raw + length : raw

//   return Math.abs(raw) < Math.abs(alt) ? raw : alt
// }

// function CornerFrame() {
//   return (
//     <>
//       <span className="pointer-events-none absolute left-[-12px] top-[-12px] h-4 w-4 border-l border-t border-black/70" />
//       <span className="pointer-events-none absolute right-[-12px] top-[-12px] h-4 w-4 border-r border-t border-black/70" />
//       <span className="pointer-events-none absolute left-[-12px] bottom-[-12px] h-4 w-4 border-l border-b border-black/70" />
//       <span className="pointer-events-none absolute right-[-12px] bottom-[-12px] h-4 w-4 border-r border-b border-black/70" />
//     </>
//   )
// }

// export default function ThreeDSnapCarousel() {
//   const [active, setActive] = useState(0)
//   const wheelLock = useRef(false)

//   const goTo = useCallback((next: number) => {
//     setActive(wrap(next, items.length))
//   }, [])

//   const next = useCallback(() => {
//     goTo(active + 1)
//   }, [active, goTo])

//   const prev = useCallback(() => {
//     goTo(active - 1)
//   }, [active, goTo])

//   useEffect(() => {
//     const onKeyDown = (e: KeyboardEvent) => {
//       if (e.key === "ArrowRight") next()
//       if (e.key === "ArrowLeft") prev()
//     }

//     window.addEventListener("keydown", onKeyDown)
//     return () => window.removeEventListener("keydown", onKeyDown)
//   }, [next, prev])

//   const visibleItems = useMemo(() => {
//     return items.map((item, i) => {
//       const offset = getOffset(i, active, items.length)
//       return { ...item, i, offset }
//     })
//   }, [active])

//   const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
//     if (wheelLock.current) return

//     if (Math.abs(e.deltaY) < 12 && Math.abs(e.deltaX) < 12) return

//     wheelLock.current = true

//     if (e.deltaY > 0 || e.deltaX > 0) {
//       next()
//     } else {
//       prev()
//     }

//     window.setTimeout(() => {
//       wheelLock.current = false
//     }, 450)
//   }

//   return (
//     <section className="relative w-full overflow-hidden bg-white px-4 py-8 md:px-8 md:py-12">
//       <div className="mx-auto flex w-full max-w-[1500px] flex-col">
//         <div
//           className="relative mx-auto flex h-[90vh] min-h-[860px] w-full items-center justify-center overflow-hidden md:h-[90vh] md:min-h-[860px]"
//           style={{ perspective: "1800px" }}
//           onWheel={handleWheel}
//         >
//           <div className="absolute inset-0 hidden md:block" />

//           {visibleItems.map((item) => {
//             const abs = Math.abs(item.offset)
//             const isActive = item.offset === 0
//             const hidden = abs > 4

//             if (hidden) return null

//             const direction = Math.sign(item.offset)

//             const x = isActive
//               ? 0
//               : direction *
//               (abs === 1 ? 350 : abs === 2 ? 540 : abs === 3 ? 700 : 860)

//             const scale = isActive
//               ? 1
//               : abs === 1
//                 ? 0.28
//                 : abs === 2
//                   ? 0.22
//                   : abs === 3
//                     ? 0.17
//                     : 0.13

//             const rotateY = isActive ? 0 : direction * (abs === 1 ? -22 : abs === 2 ? -28 : -34)
//             const opacity = isActive
//               ? 1
//               : abs === 1
//                 ? 0.72
//                 : abs === 2
//                   ? 0.48
//                   : abs === 3
//                     ? 0.24
//                     : 0.12

//             const blur = isActive ? 0 : abs === 1 ? 2 : abs === 2 ? 5 : 8
//             const z = isActive ? 50 : 50 - abs
//             const y = isActive ? 0 : abs === 1 ? 10 : abs === 2 ? 18 : 24

//             return (
//               <motion.button
//                 key={`${item.src}-${item.i}`}
//                 type="button"
//                 className="absolute left-1/2 top-1/2 block -translate-x-1/2 -translate-y-1/2 transform-gpu cursor-pointer border-0 bg-transparent p-0 text-left"
//                 style={{ zIndex: z, transformStyle: "preserve-3d" }}
//                 initial={false}
//                 animate={{
//                   x,
//                   y,
//                   scale,
//                   rotateY,
//                   opacity,
//                   filter: `blur(${blur}px)`,
//                 }}
//                 transition={{
//                   type: "spring",
//                   stiffness: 140,
//                   damping: 24,
//                   mass: 0.9,
//                 }}
//                 drag="x"
//                 dragConstraints={{ left: 0, right: 0 }}
//                 dragElastic={0.08}
//                 onDragEnd={(_, info) => {
//                   if (info.offset.x < -70) next()
//                   else if (info.offset.x > 70) prev()
//                   else if (!isActive) goTo(item.i)
//                 }}
//                 onClick={() => {
//                   if (!isActive) goTo(item.i)
//                 }}
//                 aria-label={`Go to slide ${item.i + 1}`}
//               >
//                 <motion.div
//                   className="relative h-[470px] w-[320px] md:h-[540px] md:w-[375px]"
//                   whileHover={isActive ? { scale: 1.015 } : undefined}
//                   transition={{ duration: 0.25 }}
//                 >
//                   {isActive && <CornerFrame />}

//                   <div className="relative h-full w-full overflow-hidden bg-transparent shadow-[0_30px_80px_rgba(0,0,0,0.08)]">
//                     <Image
//                       src={item.src}
//                       alt={`Thirty Thousand artwork ${item.i + 1}`}
//                       fill
//                       sizes="(max-width: 768px) 80vw, 375px"
//                       className="object-contain"
//                       priority={item.i === active}
//                       unoptimized
//                     />
//                   </div>
//                 </motion.div>
//               </motion.button>
//             )
//           })}

//         </div>

//         <div className="mt-8 md:hidden">
//           <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
//             {items.map((item, i) => (
//               <button
//                 key={item.src}
//                 type="button"
//                 onClick={() => goTo(i)}
//                 className={`relative h-[110px] min-w-[84px] snap-center overflow-hidden transition ${i === active ? "opacity-100" : "opacity-45"
//                   }`}
//               >
//                 <Image
//                   src={item.src}
//                   alt={`Thumbnail ${i + 1}`}
//                   fill
//                   className="object-cover"
//                   unoptimized
//                 />
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }