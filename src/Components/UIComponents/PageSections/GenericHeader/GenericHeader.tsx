import styles from './Styles/GenericHeader.module.scss'
import headerBottomStyles from './Styles/HeaderBottom.module.scss'
import headerSandwichStyles from './Styles/HeaderSandwich.module.scss'
import BlueprintGrid from "../../BlueprintGrid/StaticGrid/BlueprintGrid.tsx";
import BlueprintGridInteractive from "../../BlueprintGrid/InteractiveGrid/BlueprintGridInteractive.tsx";

interface GenericHeaderProps {
    middleText: string;
    bigText: string;
    smallText: string;
}

export default function GenericHeader(props: GenericHeaderProps) {
    if (props.middleText.length + props.smallText.length === 0) {
    //     TODO: Add bottom alignment header case here
        return (
            <>
                <div className={styles.headerContainer}>
                    <div className={headerBottomStyles.headerParent}>
                        <BlueprintGrid></BlueprintGrid>
                        
                        <section className={`${styles.headerSection} ${headerBottomStyles.headerSection}`}>
                            <h1 className={`${styles.bigTextBase} ${headerBottomStyles.bigText}`}>
                                {props.bigText}
                            </h1>
                        </section>
                    </div>

                    <hr className={headerBottomStyles.divider} />
                </div>
            </>
        )
    }
    
    // Default case - sandwich: all three text objects
    return (
        <>
            <div className={headerSandwichStyles.headerParent}>
                <BlueprintGrid></BlueprintGrid>

                <section className={styles.headerSection}>
                    <h2 className={`${headerSandwichStyles.middleText} ${styles.headerTextComponent}`}>
                        {props.middleText}
                    </h2>
                    <h1 className={`${styles.bigTextBase} ${headerSandwichStyles.bigText} ${styles.headerTextComponent}`}>
                        {props.bigText}
                    </h1>
                    <p className={`${headerSandwichStyles.smallText} ${styles.headerTextComponent}`}>
                        {props.smallText}
                    </p>
                </section>
            </div>
        </>
    )
}