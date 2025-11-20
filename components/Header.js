import React from 'react';

const Header = () => {
    return (
        <header>
            <h1>Email Client</h1>
            <nav>
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="/editor">Editor</a></li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;