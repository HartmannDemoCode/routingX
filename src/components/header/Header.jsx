import { NavLink, Link } from 'react-router'
import styles from './header.module.css'
import { logout } from '../../../apiReader'
import { useNavigate } from 'react-router'

const menuItems = [
	{ label: 'show name', to: '/showname' },
	{ label: 'update name', to: 'updatename' },
	{ label: 'reader', to: '/reader' },
	{ label: 'login', to: '/login' },
	{ label: 'viewer', to: '/viewer' },
]

function Header() {
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    }

	return (
		<header className={style.top_menu} role="banner">
			<nav aria-label="Main navigation" className={style.top_menu__nav}>
				<ul className={style.top_menu__list}>
					{menuItems.map((item) => (
						<li className={style.top_menu__item} key={item.to}>
							<NavLink
                            className={({ isActive }) =>
                                    `${style.top_menu__link}${isActive ? ' ${style.top_menu__link__active}' : ''}`
                                }
                                to={item.to}
							>
								{item.label}
							</NavLink>
						</li>
					))}
                    <li>
                        <button onClick={handleLogout}>logout</button>
                    </li>
				</ul>

			</nav>
		</header>
	)
}

export default Header
