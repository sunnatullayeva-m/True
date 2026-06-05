import data from './db.json'
import styles from './About.module.scss'
import icon1 from '../../../public/icon1.svg'
import img1 from '../../assets/img1.svg'

function About() {
    return (
        <div className={styles.bg}>

            <h1 className={styles.h1}>Мы предлагаем <br />
                полный комплекс услуг</h1>

            <section className={styles.section}>
                <div className={styles.grid}>
                    {data.map((item) => (
                        <div key={item.id} className={styles.card}>
                            <img src={`/${item.icon}`} alt={item.title} />
                            <h3>{item.title}</h3>
                            <p>{item.desc}</p>
                        </div>
                    ))}
                </div>

                <img src={img1} alt="Fitness" className={styles.img1} />
            </section>

        </div>
    )
}

export default About