import { NavLink } from 'react-router'
import './header.css'

const menuItems = [
	{ label: 'Image list', to: '/imagelist' },
	{ label: 'Item 2', to: '/item-2' },
	{ label: 'Item 3', to: '/item-3' },
	{ label: 'Item 4', to: '/item-4' },
]

function Header() {
	return (
		<header className="top-menu" role="banner">
			<nav aria-label="Main navigation" className="top-menu__nav">
				<ul className="top-menu__list">
					{menuItems.map((item) => (
						<li className="top-menu__item" key={item.to}>
							<NavLink
								className={({ isActive }) =>
									`top-menu__link${isActive ? ' top-menu__link--active' : ''}`
								}
								to={item.to}
							>
								{item.label}
							</NavLink>
						</li>
					))}
				</ul>
			</nav>
		</header>
	)
}

export default Header
