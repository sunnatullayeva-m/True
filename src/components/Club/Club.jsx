import styles from './Club.module.scss'
import page4 from '../../assets/page4.svg'

function Club() {
    return (
        <div>

            <section className={styles.blueHeroSection}>
                <div className={styles.container}>
                    <h3 className={styles.blueSubtitle}>КЛУБ TRUE</h3>
                    <h1 className={styles.blueTitle}>Открыть клуб вместе с TRUE</h1>

                </div>
            </section>

            <img className={styles.image} src={page4} alt="" />


        </div>
    )
}

export default Club