// Style Imports
import styles from "./CoreLayout.module.scss";
// Library Imports
import {BrowserRouter, Navigate, Route, Routes} from "react-router";
// Class Imports
import {MenuIsClosingProvider} from "../Components/UIComponents/Navigation/ContextProviders/MenuIsClosingContext.tsx";
import {MenuExpandedProvider} from "../Components/UIComponents/Navigation/ContextProviders/MenuExpandedProvider.tsx";
// File Imports
import CustomCursor from "../Components/UIComponents/CustomCursor/CustomCursor.tsx";
import NavigationMenu from "../Components/UIComponents/Navigation/NavigationMenu.tsx";
import ScrollToTop from "../Components/Helpers/ScrollManagement/ScrollToTop/ScrollToTop.tsx";
import Homepage from "@/Pages/StaticLayoutPages/Homepage/Homepage.tsx";
import Contact from "@/Pages/StaticLayoutPages/Contact/Contact.tsx";
import AboutMe from "@/Pages/StaticLayoutPages/About/AboutMe.tsx";
import PhotographyPage from "@/Pages/DynamicLayoutPages/Projects/Photography/Photography.tsx";
import ProjectsPage from "@/Pages/DynamicLayoutPages/Projects/Projects.tsx";
import PageNotFound from "@/Pages/StaticLayoutPages/404PageNotFound/PageNotFound.tsx";
import Footer from "@/Components/UIComponents/PageSections/Footer/Footer.tsx";

export default function CoreLayout() {
    return (
        <>
            <MenuExpandedProvider>
                <MenuIsClosingProvider>
                    <BrowserRouter>
                        {/*Automatically scroll to top on page load*/}
                        <ScrollToTop />
                        
                        {/*Shows navigation menu overlay*/}
                        <NavigationMenu />
                        
                        {/*React Router configuration*/}
                        <Routes>
                            {/*Core Navigation Pages*/}
                            <Route path="/" element={<Homepage />} />
                            <Route path="/home" element={<Navigate to="/" replace />} />
                            <Route path="/contact" element={<Contact />} />
                            <Route path="/about" element={<AboutMe />} />
                            
                            {/*Projects Pages*/}
                            <Route path="/projects" element={<ProjectsPage />} />
                            <Route path="/projects/photography" element={<PhotographyPage />} />
                            
                            {/*Dynamic Project Links*/}
                            <Route path="/projects/*" element={<PageNotFound />} />
                            
                            {/*TODO: Program 404 page*/}
                            <Route path="*" element={<PageNotFound />} />
                        </Routes>
                        
                        <Footer />
                    </BrowserRouter>
                    
                    {/*Applies the custom cursor effect*/}
                    <CustomCursor />
                </MenuIsClosingProvider>
            </MenuExpandedProvider>
        </>
    )
}