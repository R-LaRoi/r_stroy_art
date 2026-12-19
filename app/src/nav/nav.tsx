// import Link from 'next/link'
// import Image, { type StaticImageData } from 'next/image'
// import { AnimatePresence, motion } from 'framer-motion'
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
// import { faStarOfLife } from '@fortawesome/free-solid-svg-icons'

// type NavProps = {
//   navActive: boolean
//   setNavActive: React.Dispatch<React.SetStateAction<boolean>>
//   showNavMenu: () => void

// }

// export default function NavBar({ navActive, setNavActive, showNavMenu }: NavProps) {
//   return (
//     <header className="sticky top-0 z-[40] w-full bg-white px-10 md:px-6 pt-4">
//       <div className="relative">
//         <div className="flex items-center justify-between">
//           <a href="/" className="p-2 text-black">
//             RACHEL STROY
//           </a>

//           <div className="relative">
//             <AnimatePresence>
//               {navActive && (
//                 <motion.div
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   exit={{ opacity: 0 }}
//                   className="fixed inset-0 z-[9999] bg-[#f1f1f1]"
//                 >
//                   <button
//                     type="button"
//                     className="absolute top-5 right-5 p-6 text-4xl text-zinc-900"
//                     onClick={() => setNavActive(false)}
//                     aria-label="Close menu"
//                   >
//                     <FontAwesomeIcon icon={faStarOfLife} />
//                   </button>

//                   <div className="h-full p-6 md:p-10">
//                     <div className="h-full rounded-[30px] bg-[#19191b]">
//                       <ul className="nav-list text-left">
//                         {['Projects', 'Services', 'Contact'].map((link) => (
//                           <Link key={link} href={`/Pages/${link}`}>
//                             <li className="li-list">
//                               <span>{link}</span>
//                             </li>
//                           </Link>
//                         ))}
//                       </ul>
//                     </div>
//                   </div>
//                 </motion.div>
//               )}
//             </AnimatePresence>

//             {!navActive && (
//               <button
//                 type="button"
//                 onClick={showNavMenu}
//                 className="mr-4 md:mr-8 pr-4 md:pr-8 cursor-pointer"
//                 aria-label="Open menu"
//               >
//                 <svg
//                   width="61"
//                   height="40"
//                   viewBox="0 0 61 30"
//                   fill="none"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <g clipPath="url(#clip0_1490_325)">
//                     <path d="M11 24.93 C27.33 24.93 43.66 24.93 60 24.93" stroke="#292929" strokeWidth="2" />
//                     <path d="M16 14.93 C25.66 14.93 35.33 14.93 45 14.93" stroke="#292929" strokeWidth="2" />
//                     <path d="M1 4.93 C17.33 4.93 33.66 4.93 50 4.93" stroke="#292929" strokeWidth="2" />
//                   </g>
//                   <defs>
//                     <clipPath id="clip0_1490_325">
//                       <rect width="61" height="30" fill="white" />
//                     </clipPath>
//                   </defs>
//                 </svg>
//               </button>
//             )}
//           </div>
//         </div>


//       </div>
//     </header>
//   );
// }