import styles from "./Footer.module.scss"
import GradientTextHeader from "../../TextComponents/GradientTextHeader/GradientTextHeader.tsx";
import {NavLink} from "react-router";
import BlueprintGridBottom from "@/Components/UIComponents/BlueprintGrid/BottomGrid/BlueprintGridBottom.tsx";

export default function Footer() {
    return (
        <>
            <div className={styles.footer}>
                <div className={styles.footerGrid}>
                    <BlueprintGridBottom />
                </div>
                
                <hr className={styles.divider} />
                
                <div className={styles.footerContainer}>
                    {/*<div className={`${styles.footerBox} ${styles.leftBox}`}>*/}
                        <div className={styles.footerTitleText}>
                            <GradientTextHeader tagType='h3' text="Where to" textSize='clamp(50px, 8vw, 100px)' margin='0' />
                            <br></br>
                            <GradientTextHeader tagType='h3' text="next?" textSize='clamp(50px, 8vw, 100px)' margin='0' />
                        </div>
                        
                        {/*<p className={`${styles.footerSmallText} ${styles.footerCopyright}`}>©{(new Date().getFullYear())} Thalia Myers</p>*/}
                    {/*</div>*/}
                    
                    {/*<div className={styles.horizontalSpacer} />*/}
                    
                    {/*<div className={`${styles.footerBox} ${styles.rightBox}`}>*/}
                        <ul className={styles.footerList}>
                            <li className={styles.footerListItem}>
                                <NavLink to="/" viewTransition>Home</NavLink>
                            </li>
                            <li className={styles.footerListItem}>
                                <NavLink to="/projects" viewTransition>Projects</NavLink>
                            </li>
                            <li className={styles.footerListItem}>
                                <NavLink to="/aboutme" viewTransition>About Me</NavLink>
                            </li>
                            <li className={styles.footerListItem}>
                                <NavLink to="/contact" viewTransition>Contact</NavLink>
                            </li>
                        </ul>
                    
                    <p className={`${styles.footerSmallText} ${styles.footerCopyright}`}>©{(new Date().getFullYear())} Thalia Myers</p>    
                    
                        <a href="mailto:contact@heyitsthalia.com" className={`${styles.footerSmallText} ${styles.footerEmail}`}>contact@heyitsthalia.com</a>
                    {/*</div>*/}
                </div>
            </div>
        </>
    )
}