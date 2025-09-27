import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './globals.css';

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: 'Connect Tech',
  description: 'Plataforma de vagas com Next.js e Bootstrap',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body>
        <Navbar/>
        <main className="container my-4">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
