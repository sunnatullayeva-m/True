import logo from '../../assets/logo.svg'
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import styles from './Layout.module.scss'
import flag from '../../assets/flag.png'
import flagg from '../../assets/flag 1.svg'
import { useState } from 'react';



function Layout() {

    const navigate = useNavigate();
    const handleRequestClick = () => {
        navigate('/advantages');

        setTimeout(() => {
            const formSection = document.getElementById('contact-form');
            if (formSection) {
                formSection.scrollIntoView({ behavior: 'smooth' });
            }
        }, 100);
    };

    return (
        <div>

             <header className={styles.father}>

                <div className={styles.logo}>

                    <img src={logo} alt="" />

                </div>


                <div className={styles.chap}>

                    <div className={styles.ong}>
                        <div >

                            <span><img className={styles.flag} src={flag} alt="" /> Ru</span>
                            <span><img className={styles.flagg} src={flagg} alt="" /></span>
                        </div>

                        <a href="+998906066666" className={styles.number}>
                            +998 (90)-606-66-66
                        </a>
                    </div>

                    <button onClick={handleRequestClick} className={styles.btn}>

                        оставить заявку

                    </button>

                </div>

            </header > 

            <hr className={styles.hr} />


            <nav className='nav' style={{ display: 'flex', justifyContent: 'space-around', fontSize: '17px' }}>
                <NavLink
                    to='/'
                    className={({ isActive }) => isActive ? `${styles.nav} ${styles.active}` : styles.nav}
                >
                    о бренде
                </NavLink>

                <NavLink
                    to='/products'
                    className={({ isActive }) => isActive ? `${styles.nav} ${styles.active}` : styles.nav}
                >
                    продукции
                </NavLink>

                <NavLink
                    to='/advantages'
                    className={({ isActive }) => isActive ? `${styles.nav} ${styles.active}` : styles.nav}
                >
                    преимущества
                </NavLink>

                <NavLink
                    to='/club'
                    className={({ isActive }) => isActive ? `${styles.nav} ${styles.active}` : styles.nav}
                >
                    открыть клуб
                </NavLink>

                <NavLink
                    to='/contact'
                    className={({ isActive }) => isActive ? `${styles.nav} ${styles.active}` : styles.nav}
                >
                    контакты
                </NavLink>
            </nav>




            <Outlet />


            <footer className={styles.foot}>
                <div className={styles.container}>
                    <div className={styles.col1}>
                        <h3>КАТАЛОГ ТОВАРОВ</h3>
                        <p>КАРДИО ТРЕНАЖЕРЫ</p>
                        <p>COMPOSITE STRENGTH</p>
                        <p>TRUE STRETCH</p>
                        <p>САЙКЛИНГ</p>
                        <p>ГРУППОВЫЕ ТРЕНИРОВКИ</p>
                        <p>СИЛОВЫЕ ТРЕНАЖЕРЫ</p>
                        <p>КОНСОЛИ</p>
                        <p className={styles.logo}>© TRUE FITNESS</p>
                    </div>

                    <div className={styles.col2}>
                        <h3>ИНФОРМАЦИЯ</h3>
                        <p className={styles.p}>О Бренде</p>
                        <p className={styles.p}>Преимущества</p>
                        <p className={styles.p}>открыть клуб</p>
                        <p className={styles.p}>продукции</p>
                        <p className={styles.p}>контакты</p>

                    </div>

                    <div className={styles.col3}>
                        <h3>КОНТАКТЫ</h3>
                        <p>ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ</p>
                        <p>КОНТАКТЫ</p>
                    </div>

                    <div className={styles.col4}>
                        <h3>ПОДПИСАТЬСЯ НА НОВОСТИ И АКЦИИ</h3>
                    </div>
                </div>
            </footer>


        </div >
    )
}

export default Layout

