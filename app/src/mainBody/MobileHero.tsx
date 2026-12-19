// import React, { useState } from 'react';
// import '../mainBody/MobileHero.css'
// import { ScrollView } from '../scrollView/scrollView';

// export interface Post {
//   thumbnail?: string;
//   alt?: string;
// }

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

// export interface MobileHeroProps {
//   username?: string;
//   handle?: string;
//   avatarUrl?: string;
//   following?: number;
//   followers?: number;
//   likes?: number;
//   posts?: Post[];
// }

// const defaultPosts: Post[] = thirtyThousand.map((url, i) => ({
//   thumbnail: url,
//   alt: `post-${i}`,
// }));

// const MobileHero: React.FC<MobileHeroProps> = ({
//   username = 'Username',
//   handle = '@USERNAME',
//   avatarUrl,
//   following = 16,
//   followers = 93,
//   likes = 84,
//   posts = defaultPosts,
// }) => {
//   const [activeIndex, setActiveIndex] = useState<number | null>(null);

//   return (
//     <div className="mobile-hero">
//       <div className="mobile-hero__topbar">
//         <button className="icon-btn" aria-label="profile">
//           <svg viewBox="0 0 24 24" width="20" height="20">
//             <circle cx="12" cy="8" r="4" fill="currentColor" />
//             <path d="M4 20c0-4 4-6 8-6s8 2 8 6" fill="currentColor" />
//           </svg>
//         </button>
//         <div className="mobile-hero__username">
//           {username} <span className="chevron">▾</span>
//         </div>
//         <button className="icon-btn" aria-label="menu">
//           <svg viewBox="0 0 24 24" width="20" height="20">
//             <circle cx="5" cy="12" r="1.5" fill="currentColor" />
//             <circle cx="12" cy="12" r="1.5" fill="currentColor" />
//             <circle cx="19" cy="12" r="1.5" fill="currentColor" />
//           </svg>
//         </button>
//       </div>

//       <div className="mobile-hero__avatar-wrap">
//         <div
//           className="mobile-hero__avatar"
//           style={avatarUrl ? { backgroundImage: `url(${avatarUrl})` } : {}}
//         />
//       </div>

//       <div className="mobile-hero__handle">{handle}</div>

//       <div className="mobile-hero__stats">
//         <div className="stat">
//           <span className="stat__value">{following}</span>
//           <span className="stat__label">Following</span>
//         </div>
//         <div className="stat">
//           <span className="stat__value">{followers}</span>
//           <span className="stat__label">Followers</span>
//         </div>
//         <div className="stat">
//           <span className="stat__value">{likes}</span>
//           <span className="stat__label">Likes</span>
//         </div>
//       </div>

//       <div className="mobile-hero__actions">
//         <button className="btn btn--primary">Edit Profile</button>
//         <button className="icon-btn icon-btn--bordered" aria-label="saved">
//           <svg viewBox="0 0 24 24" width="16" height="16">
//             <path
//               d="M6 2h12a1 1 0 0 1 1 1v19l-7-4-7 4V3a1 1 0 0 1 1-1z"
//               fill="currentColor"
//             />
//           </svg>
//         </button>
//       </div>

//       <div className="mobile-hero__bio-placeholder">Tap to add bio</div>

//       <div className="mobile-hero__tabs">
//         <button className="tab tab--active" aria-label="grid view">
//           <svg viewBox="0 0 24 24" width="18" height="18">
//             <rect x="3" y="3" width="7" height="7" fill="currentColor" />
//             <rect x="14" y="3" width="7" height="7" fill="currentColor" />
//             <rect x="3" y="14" width="7" height="7" fill="currentColor" />
//             <rect x="14" y="14" width="7" height="7" fill="currentColor" />
//           </svg>
//         </button>
//         <button className="tab" aria-label="tagged view">
//           <svg viewBox="0 0 24 24" width="18" height="18">
//             <circle
//               cx="12"
//               cy="12"
//               r="9"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="2"
//             />
//           </svg>
//         </button>
//       </div>

//       <div className="mobile-hero__grid">
//         {posts.map((post, i) => (
//           <div
//             key={i}
//             className="grid-item"
//             onClick={() => post.thumbnail && setActiveIndex(i)}
//             role="button"
//             tabIndex={0}
//           >
//             {post.thumbnail ? (
//               <img src={post.thumbnail} alt={post.alt || `post-${i}`} loading="lazy" />
//             ) : (
//               <div className="grid-item__placeholder" />
//             )}
//           </div>
//         ))}
//       </div>

//       {activeIndex !== null && (
//         <ScrollView
//           posts={posts}
//           startIndex={activeIndex}
//           onClose={() => setActiveIndex(null)}
//         />
//       )}
//     </div>
//   );
// };

// export default MobileHero;