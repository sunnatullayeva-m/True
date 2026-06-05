import React, { useState } from 'react';
import styles from './Advantages.module.scss';
import page3 from '../../assets/page3.svg'

const Advantages = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: ''
    });
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('Yuborilmoqda...');

        const BOT_TOKEN = '8862226294:AAGN4flg7-NtfNSMqD74NTrxFKXt6LEs9mY';
        const CHAT_ID = '5188152723';

        const message = `
🔔 <b>Yangi xabar (True Fitness):</b>
👤 <b>Ism:</b> ${formData.name}
📞 <b>Telefon:</b> ${formData.phone}
✉️ <b>Email:</b> ${formData.email}
    `;

        try {
            const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    chat_id: CHAT_ID,
                    text: message,
                    parse_mode: 'HTML',
                }),
            });

            if (response.ok) {
                setStatus('Muvaffaqiyatli yuborildi!');
                setFormData({ name: '', phone: '', email: '' });
            } else {
                setStatus("Xatolik yuz berdi. Qaytadan urinib ko'ring.");
            }
        } catch (error) {
            console.error('Telegram API xatosi:', error);
            setStatus('Xatolik yuz berdi.');
        }
    };

    return (


        <div>

            <section className={styles.blueHeroSection}>
                <div className={styles.container}>
                    <h3 className={styles.blueSubtitle}>НАШИ ПРЕИМУЩЕСТВА</h3>
                    <h1 className={styles.blueTitle}>ПРЕИМУЩЕСТВА TRUE FITNESS</h1>
                    <p className={styles.blueDescription}>
                        БЛАГОДАРЯ КОТОРЫМ МЫ ЯВЛЯЕМСЯ МИРОВЫМ ЛИДЕРОМ В ПРОИЗВОДСТВЕ ФИТНЕС ОБОРУДОВАНИЯ
                    </p>
                </div>
            </section>


            <section id="contact-form" className={styles.offerSection}>
                <div className={styles.overlay}></div>
                <div className={styles.contentWrapper}>
                    <h3 className={styles.subtitle}>TRUE FITNESS</h3>
                    <h2 className={styles.title}>
                        ПОЛУЧИТЕ <br />
                        <span>  ЭКСКЛЮЗИВНОЕ <br />
                            ПРЕДЛОЖЕНИЕ</span> НА <br />
                        ТРЕНАЖЕРЫ <span>TRUE FITNESS</span>
                    </h2>
                    <p className={styles.description}>
                        МЫ БУДЕМ РАДЫ ПРОКОНСУЛЬТИРОВАТЬ ВАС И ПОМОЧЬ С ПОДБОРОМ ОБОРУДОВАНИЯ
                    </p>

                    <form className={styles.offerForm} onSubmit={handleSubmit}>
                        <input
                            type="text"
                            name="name"
                            placeholder="ИМЯ"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                        <input
                            type="tel"
                            name="phone"
                            placeholder="+998 (99)-999-99-99"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="E-MAIL"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                        <button type="submit" className={styles.submitBtn}>ОТПРАВИТЬ</button>
                    </form>

                    {status && <p className={styles.statusMsg}>{status}</p>}

                    <p className={styles.disclaimer}>
                        «НАЖИМАЯ НА КНОПКУ, ВЫ ДАЕТЕ СОГЛАСИЕ НА ОБРАБОТКУ ПЕРСОНАЛЬНЫХ ДАННЫХ И СОГЛАШАЕТЕСЬ С ПОЛИТИКОЙ КОНФИДЕНЦИАЛЬНОСТИ»
                    </p>
                </div>
            </section>

        </div>
    );
};

export default Advantages;