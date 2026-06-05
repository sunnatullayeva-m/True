import data from './db.json'
import styles from './Products.module.scss'
import inno1 from '../../../public/inno1.svg'

function Products() {
    return (
        <div className={styles.bg}>

            <section className={styles.section}>
                <h2>НАШИ ИННОВАЦИИ</h2>
                <div className={styles.grid}>
                    {data.map((item) => (
                        <div key={item.id} className={styles.card}>
                            <img src={item.image} alt={item.title} />
                            <h3>{item.title}</h3>
                        </div>
                    ))}
                </div>
            </section>

        </div>
    )
}

export default Products