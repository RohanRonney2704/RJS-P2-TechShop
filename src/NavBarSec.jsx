import { useState } from 'react';
import { IconBase, IconContext, IconsManifest } from 'react-icons';
import { FiSearch, FiShoppingCart, FiUser, FiX, FiMenu } from 'react-icons/fi';
import './NavBarSec.css';

export default function NavBarSec({ cartCount = 0, onSearch, onCartClick, onAccountClick }) {
    const [searchOpen, setSearchOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [query, setQuery] = useState('');

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        onSearch?.(query);
        setSearchOpen(false);
    };

    return (
        <header className='NavBar'>
            <div className='NavBar-gross'>
                <div className='NavBar interior'>
                    <a href='/' className='NavBar-logo'>
                        Tech<span className="NavBar-logo-accent">-Shop</span>
                    </a>
                </div>
                <div className='NavBar-actions'>
                    <div className='NavBar-search'>
                        {searchOpen ? (
                            <form onSubmit={handleSearchSubmit} className='NavBar-search-form'>
                                <input
                                    autoFocus
                                    type='text'
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder='Search here...'
                                    className='NavBar-search-input'
                                />
                                <button
                                    type="button"
                                    onClick={() => setSearchOpen(false)}
                                    className='NavBar-icon-btn'
                                    aria-label='Close search'
                                >
                                    <FiX size={20} />
                                </button>
                            </form>
                        ) : (
                            <button onClick={() => setSearchOpen(true)} aria-label='Open search'>
                                <FiSearch size={20} />
                            </button>
                        )}
                    </div>

                    <button onClick={onCartClick} aria-label='Cart'>
                        <FiShoppingCart size={20} />
                    </button>

                    <button onClick={onAccountClick} aria-label='Account'>
                        <FiUser size={20} />
                    </button>

                    <button onClick={() => setMenuOpen(!menuOpen)} aria-label='Menu'>
                        {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
                    </button>
                </div>
            </div>

            {menuOpen && (
                <nav className={`NavBar-mobile-menu ${menuOpen ? 'open' : ''}`}>
                    <a href='/'>Home</a>
                    <a href='/'>Products</a>
                    <a href='/'>Deals</a>
                    <a href='/'>Categories</a>
                    <a href='/'>About</a>
                </nav>
            )}
        </header>
    );
}