// CSS Imports
import '@/Components/UIComponents/Navigation/Resources/Styles/hamburgers.scss'
import '@/Components/UIComponents/Navigation/Resources/Styles/NavigationMenu.scss'
import homeIconStyles from '@/Components/UIComponents/Navigation/Resources/Styles/HomeIcon.module.scss'
import menuButtonStyles from '@/Components/UIComponents/Navigation/Resources/Styles/MenuButton.module.scss'
import menuOverlayStyles from '@/Components/UIComponents/Navigation/Resources/Styles/MenuOverlay.module.scss'
import searchBarStyles from '@/Components/UIComponents/Navigation/Resources/Styles/SearchBar.module.scss'
// Library Imports
import {useEffect } from "react";
import { NavLink } from "react-router";
// Class Imports
import {useMenuIsClosing} from "./ContextProviders/MenuIsClosingContext.tsx";
import {useMenuExpanded} from "./ContextProviders/MenuExpandedProvider.tsx";
// File Imports
import homeIcon from '@/Components/UIComponents/Navigation/Resources/Icons/home-icon-image.svg';
import searchIcon from '@/Components/UIComponents/Navigation/Resources/Icons/search-icon-image.svg';
import githubIcon from "@/Assets/Images/Icons/Socials/github_icon.svg";
import instagramIcon from "@/Assets/Images/Icons/Socials/instagram_icon.svg";
import githubIconGradient from "@/Assets/Images/Icons/Socials/github_icon_gradient.svg";
import instagramIconGradient from "@/Assets/Images/Icons/Socials/instagram_icon_gradient.svg";

export default function NavigationMenu() {
    // Manages menuExpanded state through provider
    const [menuExpanded, setMenu] = useMenuExpanded();
    // Manages isClosing state through provider
    const [isClosing, setIsClosing] = useMenuIsClosing();
    
    // Function run to open menu
    const openMenu = () => {
        setIsClosing(false);
        setMenu(true);
    };
    
    // Function run to close menu
    const closeMenu = () => {
        setIsClosing(true);
        setTimeout(() => {
            setMenu(false);
            setIsClosing(false);
        }, 550);
    };
    
    // Opens/closes the menu based on its current state
    const toggleMenu = () => {
        if (menuExpanded && !isClosing) {
            closeMenu();
        } else {
            openMenu();
        }
    };
    
    // Handle menu open/close keyboard shortcut
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // Ignore shortcuts when typing in an input
            const el = document.activeElement;
            if (
                el instanceof HTMLElement &&
                (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)
            ) return;
            
            // Check for input - slash to toggle or escape key to close
            if (e.key === '/') {
                e.preventDefault();
                toggleMenu();
            } else if (e.key === 'Escape' && menuExpanded && !isClosing) {
                closeMenu();
            }
        };
        
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [menuExpanded, isClosing]);
    
    const overlayClass = [
        menuOverlayStyles['navOverlay'],
        menuExpanded && !isClosing && menuOverlayStyles['navOverlay--open'],
        isClosing && menuOverlayStyles['navOverlay--closing'],
    ].filter(Boolean).join(' ');
    
    return (
        <>
            <nav>
                <div className={menuButtonStyles.navbarContainer}>
                    <NavLink className={homeIconStyles.homeIcon} to="/" onClick={closeMenu}>
                        <img src={homeIcon} alt="Home" />
                    </NavLink>
                    
                    {/*TODO: Add search bar here*/}
                    {/*<div className={searchBarStyles.searchContainer}>*/}
                    {/*    <div className={searchBarStyles.searchContainerItems}>*/}
                    {/*        <img src={searchIcon} alt="Search Icon" className={searchBarStyles.searchIcon} />*/}
                    {/*        <input className={searchBarStyles.searchInput} placeholder="Search" />*/}
                    {/*    </div>*/}
                    {/*</div>*/}
                    <label className={searchBarStyles.searchContainer}>
                        <div className={searchBarStyles.searchContainerItems}>
                            <img src={searchIcon} alt="" className={searchBarStyles.searchIcon} />
                            <input
                                type="search"
                                aria-label="Search"
                                className={searchBarStyles.searchInput}
                                placeholder="Search"
                            />
                        </div>
                    </label>
                    
                    <div className={menuButtonStyles.horizontalSpacer} />
                    
                    <button
                        className={`hamburger hamburger--collapse${menuExpanded && !isClosing ? ' is-active' : ''}`}
                        type="button"
                        onClick={toggleMenu}
                    >
                        <span className="hamburger-box">
                            <span className="hamburger-inner"></span>
                        </span>
                        <span className={menuButtonStyles.menuLabelTrack}>
                            {/*<span className={`menu-label-inner${menuExpanded && !isClosing ? ' menu-label-inner--open' : ''}`}>*/}
                            <span
                                className={`${menuButtonStyles['menuLabelInner']}${menuExpanded && !isClosing ? ` ${menuButtonStyles['menuLabelInner--open']}` : ''}`}>
                                <span className={menuButtonStyles.menuLabelText}>Menu</span>
                                <span className={menuButtonStyles.menuLabelText}>Close</span>
                            </span>
                        </span>
                    </button>
                </div>
                
                {/*Hamburger menu overlay*/}
                <div className={overlayClass} onClick={closeMenu}>
                    <nav className={menuOverlayStyles.navMenu} onClick={(e) => e.stopPropagation()}>
                        <ul>
                            <li>
                                <NavLink to="/" onClick={closeMenu} viewTransition>Home</NavLink>
                            </li>
                            <li>
                                <NavLink to="/projects" onClick={closeMenu} viewTransition>Projects</NavLink>
                            </li>
                            <li>
                                <NavLink to="/aboutme" onClick={closeMenu} viewTransition>About Me</NavLink>
                            </li>
                            <li>
                                <NavLink to="/contact" onClick={closeMenu} viewTransition>Contact</NavLink>
                            </li>
                            <li className={menuOverlayStyles.socialsRow}>
                                {/*TODO: Make this a separate component that accepts a URL*/}
                                {/*TODO: Add alt text*/}
                                <div className={menuOverlayStyles.socialsContainer}>
                                    <a href={"https://github.com/ThaliaMyers"} className={"socialsIconLink"}>
                                        <img src={githubIcon} className={menuOverlayStyles.socialsIcon}/>
                                    </a>
                                    <a href={"https://github.com/ThaliaMyers"} className={"socialsIconLink"}>
                                        <img src={githubIconGradient} className={menuOverlayStyles.overlaySocialsIcon}/>
                                    </a>
                                </div>
                                <div className={menuOverlayStyles.socialsContainer}>
                                    <a href={"https://www.instagram.com/heyitsthaliamyers"} className={"socialsIconLink"}>
                                        <img src={instagramIcon} className={menuOverlayStyles.socialsIcon}/>
                                    </a>
                                    <a href={"https://www.instagram.com/heyitsthaliamyers"} className={"socialsIconLink"}>
                                        <img src={instagramIconGradient} className={menuOverlayStyles.overlaySocialsIcon}/>
                                    </a>
                                </div>
                            </li>
                        </ul>
                    </nav>
                </div>
            </nav>
        </>
    )
}
