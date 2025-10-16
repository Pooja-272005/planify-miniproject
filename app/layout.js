// app/layout.jsx

import { Provider } from 'react-redux';
import './globals.css';
import Link from 'next/link';
import ReduxProvider from './provider';

// export const metadata = {
//   title: 'ToDo App',
//   description: 'Simple Next.js ToDo App',
// };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>
        <header className="navbar">
          <div className="navbar-left">📝 Planify </div>
          <nav className="navbar-right">
            <Link href="/" className="nav-link">Home</Link>
         <Link href="/about" className="nav-link">About</Link>
           
            <Link href="/product" className="nav-link">Product</Link>
            <Link href="/todo" className="nav-link">ToDo</Link>
            <Link href="/feedback" className="nav-link">Feedback</Link>
             <Link href="/user" className="nav-link">Users</Link>
            
            <Link href="/contact" className="nav-link">Contact</Link>
          </nav>
        </header>

        <main className="main-content">
          {children}
        </main>
     </ReduxProvider>
      </body>
    </html>
  );
}
