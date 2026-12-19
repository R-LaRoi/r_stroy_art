// "use client"

// import Image from 'next/image'
// import Link from 'next/link'
// import { useState } from 'react'

// export default function Hero() {
//   const [isThirtyArrowHovered, setIsThirtyArrowHovered] = useState(false)

//   return (
//     <div className="relative w-full flex flex-col items-center justify-start mt-12">
//       <section className="mt-6 w-full px-4 md:px-6">
//         <div className="sticky top-0 z-[70] bg-white ">
//           <div className="relative min-h-[130px] md:min-h-[150px] flex items-center px-6 md:px-8 py-8 max-w-[93vw] mx-auto">
//             <span className="absolute left-0 top-1/2 -translate-y-1/2 h-[58px] md:h-[72px] w-[16px] border-l border-t border-b border-black" />
//             <span className="absolute right-0 top-1/2 -translate-y-1/2 h-[58px] md:h-[72px] w-[16px] border-r border-t border-b border-black" />

//             <div className="flex w-full items-center justify-between gap-10 md:gap-12">
//               <div className="min-w-0">
//                 <p className="uppercase tracking-[0.02em] text-[0.75rem] md:text-[20px] leading-[1] text-[#111] truncate">
//                   Thirty Thousand Five Sixty Two
//                 </p>
//                 <p className="mt-1 text-[0.75rem] md:text-[18px] text-black/50 leading-[1] tracking-tight truncate">
//                   Charcoal on paper, 2020
//                 </p>
//               </div>

//               <Link
//                 href="/thirtythousand"
//                 className="group flex shrink-0 items-center justify-center"
//                 onMouseEnter={() => setIsThirtyArrowHovered(true)}
//                 onMouseLeave={() => setIsThirtyArrowHovered(false)}
//                 aria-label="Open the Thirty Thousand Five Sixty Two gallery"
//               >
//                 <div
//                   className={`flex h-[74px] w-[74px] items-center justify-center rounded-full border border-black transition-colors duration-300 ${isThirtyArrowHovered ? 'bg-black' : 'bg-transparent'}`}
//                 >
//                   <svg
//                     width="74"
//                     height="74"
//                     viewBox="0 0 74 74"
//                     fill="none"
//                     xmlns="http://www.w3.org/2000/svg"
//                     className="transition-colors duration-300"
//                   >
//                     <path
//                       d="M18 56L56 18"
//                       stroke={isThirtyArrowHovered ? 'white' : 'black'}
//                       strokeWidth="2"
//                     />
//                     <path
//                       d="M33 18H56V41"
//                       stroke={isThirtyArrowHovered ? 'white' : 'black'}
//                       strokeWidth="2"
//                     />
//                   </svg>
//                 </div>
//               </Link>

//               <div className="flex min-w-0 flex-col items-end text-right">
//                 <p className="uppercase tracking-[0.02em] text-[0.75rem] md:text-[20px] leading-[1] text-[#111] truncate">
//                   Connect
//                 </p>
//                 <a
//                   href="/articles"
//                   className="inline-block text-[0.75rem] md:text-[16px] text-black/50 leading-[2] tracking-tight underline underline-offset-4"
//                 >
//                   View
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="mt-8 max-w-[93vw] mx-auto">
//           <div className="hidden lg:grid gap-8 lg:grid-cols-[0.9fr_1.1fr] items-start">
//             <div className="space-y-6 text-black translate-y-[50%]">
//               <p className="instrument-serif-regular text-xl md:text-2xl leading-[1.05]">
//                 Rachel Stroy&apos;s <em>Thirty Thousand Five Sixty Two</em> is a series of 30 figurative charcoal and paper drawings.
//               </p>
//               <p className="instrument-serif-regular text-base md:text-lg leading-[1.35]">
//                 The series grapples with the psychological impact of being identified as a number and the resulting effacing of their identity. The work also delves into the social significance of kinship and the deterioration of family structures due to mass incarceration.
//               </p>
//             </div>
//             <div className="grid gap-4 lg:grid-cols-2">
//               <div className="relative w-full h-[620px] md:h-[720px] overflow-hidden">
//                 <Image
//                   src="https://github.com/user-attachments/assets/e0068bcc-1a89-4947-92c5-0d3c65cfe3e8"
//                   alt="Thirty Thousand Five Sixty Two image"
//                   fill
//                   style={{ objectFit: 'cover', objectPosition: 'center' }}
//                   quality={100}
//                 />
//               </div>
//               <div className="relative w-full h-[620px] md:h-[720px] overflow-hidden">
//                 <Image
//                   src="https://github.com/user-attachments/assets/b983f1e7-d1dc-4e70-8a87-6607e126d193"
//                   alt="Thirty Thousand Five Sixty Two second image"
//                   fill
//                   style={{ objectFit: 'cover', objectPosition: 'center' }}
//                   quality={100}
//                 />
//               </div>
//             </div>
//           </div>

//           <div className="lg:hidden">
//             <div className="relative w-full h-[100vh] md:h-[calc(100vh-100px)] overflow-hidden rounded-sm">
//               <Image
//                 src="https://github.com/user-attachments/assets/e0068bcc-1a89-4947-92c5-0d3c65cfe3e8"
//                 alt="Thirty Thousand Five Sixty Two image"
//                 fill
//                 style={{ objectFit: 'cover', objectPosition: 'center' }}
//                 quality={100}
//               />
//             </div>
//             <div className="space-y-6 text-black mt-8">
//               <p className="instrument-serif-regular text-xl md:text-2xl leading-tight">
//                 Rachel Stroy&apos;s <em>Thirty Thousand Five Sixty Two</em> is a series of 30 figurative charcoal and paper drawings.
//               </p>
//               <p className="instrument-serif-regular text-base md:text-lg leading-7 text-[#111]">
//                 The series grapples with the psychological impact of being identified as a number and the resulting effacing of their identity. The work also delves into the social significance of kinship and the deterioration of family structures due to mass incarceration.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="mt-6 w-full px-4 md:px-6">
//         <div className="sticky top-0 z-[70] bg-white/95 backdrop-blur-sm">
//           <div className="relative min-h-[130px] md:min-h-[150px] flex items-center px-6 md:px-8 py-8 max-w-[93vw] mx-auto">
//             <span className="absolute left-0 top-1/2 -translate-y-1/2 h-[58px] md:h-[72px] w-[16px] border-l border-t border-b border-black" />
//             <span className="absolute right-0 top-1/2 -translate-y-1/2 h-[58px] md:h-[72px] w-[16px] border-r border-t border-b border-black" />

//             <div className="flex w-full items-center justify-between gap-10 md:gap-12">
//               <div className="min-w-0">
//                 <p className="uppercase tracking-[0.02em] text-[0.75rem] md:text-[20px] leading-[1] text-[#111] truncate">
//                   Guardians
//                 </p>
//                 <p className="mt-1 text-[0.75rem] md:text-[18px] text-black/50 leading-[1] tracking-tight truncate">
//                   Charcoal on paper, 2021
//                 </p>
//               </div>

//               <div className="flex shrink-0 justify-center">
//                 <svg
//                   width="74"
//                   height="74"
//                   viewBox="0 0 74 74"
//                   fill="none"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M18 56L56 18" stroke="black" strokeWidth="2" />
//                   <path d="M33 18H56V41" stroke="black" strokeWidth="2" />
//                 </svg>
//               </div>

//               <div className="flex min-w-0 flex-col items-end text-right">
//                 <p className="uppercase tracking-[0.02em] text-[0.75rem] md:text-[20px] leading-[1] text-[#111] truncate">
//                   Connect
//                 </p>
//                 <a
//                   href="/articles"
//                   className="inline-block mt-1 text-[0.75rem] md:text-[18px] text-black/50 leading-[1] tracking-tight underline underline-offset-4"
//                 >
//                   View
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="mt-8 max-w-[93vw] mx-auto">
//           <div className="hidden lg:grid gap-8 lg:grid-cols-[1.1fr_0.9fr] items-start">
//             <div className="grid gap-4 lg:grid-cols-2">
//               <div className="relative w-full h-[100vh] md:h-[calc(180vh-100px)] overflow-hidden rounded-sm">
//                 <Image
//                   src="https://github.com/user-attachments/assets/8e908a02-eb70-48a3-a2b0-8bf0a8717d0c"
//                   alt="Guardians image"
//                   fill
//                   style={{ objectFit: 'cover', objectPosition: 'center' }}
//                   quality={100}
//                 />
//               </div>
//               <div className="relative w-full h-[100vh] md:h-[calc(180vh-100px)] overflow-hidden rounded-sm">
//                 <Image
//                   src="https://github.com/user-attachments/assets/c7049cee-73ce-4517-97bd-02868a4b838a"
//                   alt="Guardians second image"
//                   fill
//                   style={{ objectFit: 'cover', objectPosition: 'center' }}
//                   quality={100}
//                 />
//               </div>
//             </div>

//             <div className="space-y-6 text-black translate-y-[40%] py-20">
//               <p className="instrument-serif-regular text-xl md:text-2xl leading-[1.05]">
//                 Rachel Stroy&apos;s <em>Guardians</em> is a series of large scale charcoal and paper drawings.
//               </p>
//               <p className="instrument-serif-regular text-base md:text-lg leading-[1.35]">
//                 This series of eight-foot charcoal drawings on black paper centers on flèche faîtière from New Caledonia and reliquary figures from West Africa as forms of protection, lineage, and spiritual presence. The figures are imagined not only as objects of reverence, but as bodies that carry memory, ancestry, and ceremonial power.
//               </p>
//             </div>
//           </div>

//           <div className="lg:hidden">
//             <div className="relative w-full h-[100vh] md:h-[calc(100vh-100px)] max-w-[98vw] mx-auto">
//               <Image
//                 src="https://github.com/user-attachments/assets/8e908a02-eb70-48a3-a2b0-8bf0a8717d0c"
//                 alt="Guardians image"
//                 fill
//                 style={{ objectFit: 'contain', objectPosition: 'center' }}
//                 quality={100}
//               />
//             </div>
//             <div className="mt-8 text-base md:text-lg leading-6 text-[#111] instrument-serif-regular">
//               <p className="text-xl md:text-2xl leading-tight">
//                 Rachel Stroy&apos;s <em>Guardians</em> is a series of large scale charcoal and paper drawings.
//               </p>
//               <p className="mt-4 leading-7">
//                 This series of eight-foot charcoal drawings on black paper centers on flèche faîtière from New Caledonia and reliquary figures from West Africa as forms of protection, lineage, and spiritual presence. The figures are imagined not only as objects of reverence, but as bodies that carry memory, ancestry, and ceremonial power.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="mt-6 w-full px-4 md:px-6">
//         <div className="sticky top-0 z-[70] bg-white/95 backdrop-blur-sm">
//           <div className="relative min-h-[130px] md:min-h-[150px] flex items-center px-6 md:px-8 py-8 max-w-[93vw] mx-auto">
//             <span className="absolute left-0 top-1/2 -translate-y-1/2 h-[58px] md:h-[72px] w-[16px] border-l border-t border-b border-black" />
//             <span className="absolute right-0 top-1/2 -translate-y-1/2 h-[58px] md:h-[72px] w-[16px] border-r border-t border-b border-black" />

//             <div className="flex w-full items-center justify-between gap-10 md:gap-12">
//               <div className="min-w-0">
//                 <p className="uppercase tracking-[0.02em] text-[0.75rem] md:text-[20px] leading-[1] text-[#111] truncate">
//                   Flèche Faîtière
//                 </p>
//                 <p className="mt-1 text-[0.75rem] md:text-[18px] text-black/50 leading-[1] tracking-tight truncate">
//                   Charcoal on paper, 2021
//                 </p>
//               </div>

//               <div className="flex shrink-0 justify-center">
//                 <svg
//                   width="74"
//                   height="74"
//                   viewBox="0 0 74 74"
//                   fill="none"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M18 56L56 18" stroke="black" strokeWidth="2" />
//                   <path d="M33 18H56V41" stroke="black" strokeWidth="2" />
//                 </svg>
//               </div>

//               <div className="flex min-w-0 flex-col items-end text-right">
//                 <p className="uppercase tracking-[0.02em] text-[0.75rem] md:text-[20px] leading-[1] text-[#111] truncate">
//                   Connect
//                 </p>
//                 <a
//                   href="/articles"
//                   className="inline-block mt-1 text-[0.75rem] md:text-[18px] text-black/50 leading-[1] tracking-tight underline underline-offset-4"
//                 >
//                   View
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="mt-8 max-w-[93vw] mx-auto">
//           <div className="hidden lg:grid gap-8 lg:grid-cols-[0.9fr_1.1fr] items-start">
//             <div className="space-y-6 text-black translate-y-[50%]">
//               <p className="instrument-serif-regular text-xl md:text-2xl leading-[1.05]">
//                 <em>Flèche Faîtière: Ancestral Roof Finials</em>
//               </p>
//               <p className="instrument-serif-regular text-base md:text-lg leading-[1.35]">
//                 Large-scale charcoal drawings of flèche faîtière, the carved rooftop sculptures that crown Kanak homes and signify ancestral presence, protection, and lineage.
//               </p>
//             </div>
//             <div className="grid gap-4 lg:grid-cols-2">
//               <div className="relative w-full h-[120vh] md:h-[120vh] overflow-hidden">
//                 <Image
//                   src="https://github.com/user-attachments/assets/8c16c284-a135-48d8-a89c-85dca4c371dd"
//                   alt="Flèche Faîtière image"
//                   fill
//                   style={{ objectFit: 'cover', objectPosition: 'center' }}
//                   quality={100}
//                 />
//               </div>
//               <div className="relative w-full h-[120vh] md:h-[120vh] overflow-hidden">
//                 <Image
//                   src="https://github.com/user-attachments/assets/5fba1f3c-e257-4a17-9cb6-3e5989fd698a"
//                   alt="Flèche Faîtière second image"
//                   fill
//                   style={{ objectFit: 'cover', objectPosition: 'center' }}
//                   quality={100}
//                 />
//               </div>
//             </div>
//           </div>

//           <div className="lg:hidden">
//             <div className="relative w-full h-[100vh] md:h-[calc(100vh-100px)] overflow-hidden rounded-sm">
//               <Image
//                 src="https://github.com/user-attachments/assets/8c16c284-a135-48d8-a89c-85dca4c371dd"
//                 alt="Flèche Faîtière image"
//                 fill
//                 style={{ objectFit: 'cover', objectPosition: 'center' }}
//                 quality={100}
//               />
//             </div>
//             <div className="space-y-6 text-black mt-8">
//               <p className="instrument-serif-regular text-xl md:text-2xl leading-tight">
//                 <em>Flèche Faîtière: Ancestral Roof Finials</em>
//               </p>
//               <p className="instrument-serif-regular text-base md:text-lg leading-7 text-[#111]">
//                 Large-scale charcoal drawings of flèche faîtière, the carved rooftop sculptures that crown Kanak homes and signify ancestral presence, protection, and lineage.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   )
// }