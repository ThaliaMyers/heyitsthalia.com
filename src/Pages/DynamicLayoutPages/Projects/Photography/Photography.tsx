import GradientTextHeader from "../../../../Components/UIComponents/TextComponents/GradientTextHeader/GradientTextHeader.tsx";
import styles from './Photography.module.scss';
import {NavLink} from "react-router";
import GenericHeader from "@/Components/UIComponents/PageSections/GenericHeader/GenericHeader.tsx";
import {isDevelopment} from "@/Components/Helpers/IsDevelopment.tsx";
import {useGenericProjectService} from "@/Components/Helpers/Firebase/Firestore/GenericProject/GenericProjectService.ts";

export default function PhotographyPage() {
    const albums = useGenericProjectService().filter(p => p.categoryId === "photography");
    
    return (
        <>
            {/*TODO: Replace with custom header design as seen in Figma*/}
            <GenericHeader middleText={
                ""
            } bigText={
                "Photography"
            } smallText={
                ""
            } />
            
            <p className={styles.photographyDescription}>
                I take a lot of photos of nature including landscapes, plants, and bugs. 
                I currently shoot on a Nikon Z6 III. You can see my favourite images here. Enjoy.
            </p>
            
            <p className={styles.photographyDescription}>
                All of my photos are under the Creative Commons Attribution-NonCommercial-ShareAlike (CC BY-NC-SA) license.
            </p>

            {/*<GradientTextHeader text={"Albums"} textSize={} tagType={} />*/}
            <GradientTextHeader tagType='h2' text='Albums' textSize='clamp(30px, 5vw, 100px)' margin="0px" />
                
            <div>
                {albums.map(album => (
                    <div key={album.id}>
                        <h2>{album.title}</h2>
                        <p>{album.subtitle}</p>
                        {album.coverImage && <img src={album.coverImage} alt={album.title} />}
                    </div>
                ))}
            </div>
        </>
    );
}
