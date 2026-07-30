import React, { FC } from 'react';
import { Link } from 'react-router-dom';
import styles from './app-header.module.css';
import { TAppHeaderUIProps } from './type';
import {
  BurgerIcon,
  ListIcon,
  Logo,
  ProfileIcon
} from '@zlden/react-developer-burger-ui-components';

export const AppHeaderUI: FC<TAppHeaderUIProps> = ({
  userName,
  activeLink
}) => (
  <header className={styles.header}>
    <nav className={`${styles.menu} p-4`}>
      <div className={styles.menu_part_left}>
        <Link
          to='/'
          className={`${styles.link} ${activeLink === 'constructor' ? styles.link_active : ''}`}
        >
          <BurgerIcon
            type={activeLink === 'constructor' ? 'primary' : 'secondary'}
          />
          <p className='text text_type_main-default ml-2 mr-10'>Конструктор</p>
        </Link>
        <Link
          to='/feed'
          className={`${styles.link} ${activeLink === 'feed' ? styles.link_active : ''}`}
        >
          <ListIcon type={activeLink === 'feed' ? 'primary' : 'secondary'} />
          <p className='text text_type_main-default ml-2'>Лента заказов</p>
        </Link>
      </div>
      <div className={styles.logo}>
        <Link to='/'>
          <Logo className='' />
        </Link>
      </div>
      <div className={styles.link_position_last}>
        <Link
          to='/profile'
          className={`${styles.link} ${activeLink === 'profile' ? styles.link_active : ''}`}
        >
          <ProfileIcon
            type={activeLink === 'profile' ? 'primary' : 'secondary'}
          />
          <p className='text text_type_main-default ml-2'>
            {userName || 'Личный кабинет'}
          </p>
        </Link>
      </div>
    </nav>
  </header>
);
