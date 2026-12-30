import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db, storage } from '@/firebase.js';
import { ref, getDownloadURL } from "firebase/storage";
import GradientTextHeader from "../../../../Components/UIComponents/TextComponents/GradientTextHeader/GradientTextHeader.tsx";
import './Interests.scss';
import {NavLink} from "react-router";
import {isDevelopment} from "@/Components/Helpers/IsDevelopment.tsx";

const CATEGORY_ORDER = [
    "Design and Development",
    "Photography",
    "Other Technology"
];

// TODO: Convert to .tsx
export default function Interests() {
    const [groupedInterests, setGroupedInterests] = useState([]);

    useEffect(() => {
        async function fetchInterests() {
            try {
                const snapshot = await getDocs(collection(db, 'Interests Categories'))
                const allDocs = snapshot.docs;
                
                // Fetch the URLs for all images from Firebase
                const imageUrls = await Promise.all(
                    allDocs.map(async (doc) => {
                        try {
                            const storagePath = `interests/${doc.id}.png`;
                            const imageRef = ref(storage, storagePath);
                            const url = await getDownloadURL(imageRef);
                            
                            if (isDevelopment()) {
                                console.log(url);
                            }
                            return url;
                        } catch {
                            if (isDevelopment()) {
                                console.error("Failed to fetch image");
                            }
                            return null;
                        }
                    })
                );
                
                const mergedData = allDocs.map((doc, i) => ({
                    ...doc.data(),
                    id: doc.id,
                    imageUrl: imageUrls[i]
                }));

                const grouped = {};
                mergedData.forEach(item => {
                    const category = item.category;
                    if (!grouped[category]) grouped[category] = [];
                    grouped[category].push(item)
                });

                const orderedCategories = CATEGORY_ORDER.filter(cat => grouped[cat]);
                const groupedInterests = orderedCategories.map(cat => ({
                    category: cat,
                    items: grouped[cat].sort((a, b) => a.index - b.index)
                }));

                setGroupedInterests(groupedInterests);
            } catch (e) {
                if (isDevelopment()) {
                    console.error("Error loading data:", e);
                }
            }
        }

        fetchInterests();
    }, []);

    return (
        <div className='myInterests'>
            <section className='myInterestsHeader'>
                <GradientTextHeader tagType='h2' text='My Interests' textSize='clamp(30px, 5vw, 100px)' />
            </section>
            {groupedInterests.map(({ category, items }) => (
                <section key={category} className='interestsCategory'>
                    <h3 className='interestsSubheaderText'>{category}</h3>
                    <div className='interestsGrid'>
                        {items.map(item => (
                            <NavLink className='interestCard' to={`/projects/${item.id}`} style={{ textDecoration: 'none' }}>
                                <div key={item.index} >
                                    {item.imageUrl ? (
                                        <img
                                            src={item.imageUrl}
                                            alt={`${item.title} image`}
                                            style={{ width: '100%' }}
                                            className='interestImage'
                                        />
                                    ) : (
                                        <div style={{ background: 'linear-gradient(90deg, #77A3F9 0%, #C0ADFD 100%), #D9D9D9', width: '100%', aspectRatio: '16/9', borderRadius: '30px' }}></div>
                                    )}
                                    {/*TODO: Make interest card its own component*/}
                                    <div className="interestCardContent">
                                        {/*InterestsSection Card Title*/}
                                        <h4 className="interestCardTitle">{item.title}</h4>

                                        {/*InterestsSection Card Tags*/}
                                        {item.tags?.length > 0 && (
                                            <div className='interestTags'>
                                                {item.tags.map(tag => (
                                                    <span key={tag} className='interestTag'>{tag}</span>
                                                ))}
                                            </div>
                                        )}

                                        <br></br>

                                        {/*InterestsSection Card Description*/}
                                        <p className="interestCardDescription">{item.description}</p>
                                    </div>
                                </div>
                            </NavLink>
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
}
