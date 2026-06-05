import styles from './Contact.module.scss'
import page5 from '../../assets/page5.svg' 

function Contact() {
    return (
        <div>

            <section className={styles.section}>
                <div className={styles.head}>
                    <p className={styles.tag}>КОНТАКТЫ</p>
                    <h2 className={styles.mainTitle}>ШОУ РУМ TRUE В ТАШКЕНТЕ</h2>
                    <p className={styles.subTitle}>
                        ПОСЕТИТЕ НАШ ВЫСТАВОЧНЫЙ ЗАЛ В ТАШКЕНТ СИТИ, BOULEVARD
                    </p>
                </div>

                <div className={styles.body}>
                    <div className={styles.wrapper}>
                        <div className={styles.map}>
                            <iframe
                                src={page5}
                                width="200%"
                                height="100%"
                                style={{ border: 0, marginLeft: -30 }}
                                allowFullScreen=""
                                loading="lazy"
                            ></iframe>
                        </div>

                        <div className={styles.info}>
                            <h3 className={styles.dist}>
                                ОФИЦИАЛЬНЫЙ ДИСТРИБЬЮТЕР <br /> В УЗБЕКИСТАНЕ - PROWELLNESS
                            </h3>

                            <div className={styles.links}>
                                <a href="tel:+998906066666">+998 (90)-606-66-66</a>
                                <a href="mailto:info@prowellness.uz">info@prowellness.uz</a>
                            </div>

                            <p className={styles.address}>
                                Адрес: Ташкент Сити, Бульвард, <br /> Ул. Фурката 2А
                            </p>

                            <div className={styles.time}>
                                <p>ПН-СБ С 9:00-19:00</p>
                                <p className={styles.closed}>ВС НЕ РАБОЧИЙ</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    )
}

export default Contact