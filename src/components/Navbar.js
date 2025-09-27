"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isCollapsed, setIsCollapsed] = useState(true);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        {/* Logo e título */}
        <ul className="nomepagina">
          <li>
          <Link className="navbar-brand pixel-font" href="/">CONNECT+TECH</Link>

          </li>
          <li>
            <p className="text-light small ms-2 mb-0">Seu portal de vagas de tecnologia</p>
          <span className="text-light small ms-2 ms-5">conectando talentos</span>

          </li>
        
        </ul>
        {/* Botão hamburguer mobile */}
        <button 
          className="navbar-toggler" 
          type="button" 
          onClick={() => setIsCollapsed(!isCollapsed)} 
          aria-controls="navbarNav" 
          aria-expanded={!isCollapsed} 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Barra de pesquisa */}
        <form className="d-flex mx-3 flex-grow-1">
          <div className="input-group">
            <input 
              className="form-control" 
              type="search" 
              placeholder="Cargo, palavras-chave ou empresa" 
              aria-label="Pesquisar"
            />
            <input 
              className="form-control" 
              type="search" 
              placeholder="Estado de São Paulo" 
              aria-label="Localização"
            />
            <button className="btn btn-primary" type="submit">
              <i className="bi bi-search"></i>
            </button>
          </div>
        </form>

        {/* Menu colapsável */}
        <div className={`collapse navbar-collapse ${isCollapsed ? "" : "show"}`} id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="btn btn-primary me-2" href="/login">Login</Link>
            </li>
            <li className="nav-item">
              <Link className="btn btn-outline-light" href="/cadastro">Registrar</Link>
            </li>
          </ul>
        </div>

      </div>
    </nav>
  );
}
