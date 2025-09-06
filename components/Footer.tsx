
import React from 'react';

export const Footer: React.FC = () => {
    return (
        <footer className="w-full py-6 text-center text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Scent Persona. All rights reserved.</p>
        </footer>
    );
}
