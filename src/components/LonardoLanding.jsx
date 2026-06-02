import React from 'react';
import './lonardo.css';

const LonardoLanding = () => {
  return (
    <section className="lonardo-wrap">
      <div className="lonardo-card">
        <header className="lonardo-header">
          <div className="lonardo-avatar">LM</div>
          <div>
            <h2 className="lonardo-name">Lonardo Almeida Medeiros, <span className="age">23</span></h2>
            <div className="lonardo-muted">Estudante de Administração — IBMEC</div>
          </div>
        </header>

        <div className="lonardo-section">
          <h3>Sobre</h3>
          <p className="lonardo-muted">Estudante de Administração focado em gestão financeira e operações. Interessado em análise de dados aplicada a processos e otimização de recursos. Em busca de estágios que permitam aplicar conhecimentos acadêmicos em soluções reais.</p>
        </div>

        <div className="lonardo-section">
          <h3>Resumo profissional (exemplo)</h3>
          <p className="lonardo-muted">Atualmente estagiário em planejamento financeiro em uma fintech local; participei da automação de relatórios mensais e do desenvolvimento de um painel em Power BI para acompanhamento de KPIs operacionais. Em projetos universitários, coordenei uma consultoria que reduziu custos de um cliente em 12%.</p>
        </div>

        <div className="lonardo-section">
          <h3>Habilidades</h3>
          <div className="lonardo-skills">
            <span className="lonardo-chip">Excel Avançado</span>
            <span className="lonardo-chip">Power BI</span>
            <span className="lonardo-chip">SQL Básico</span>
            <span className="lonardo-chip">Gestão de Projetos</span>
            <span className="lonardo-chip">Comunicação</span>
          </div>
        </div>

        <div className="lonardo-section">
          <h3>Contato</h3>
          <div className="lonardo-contact">
            <div className="lonardo-muted"><strong>Email:</strong> lonardo.medeiros@example.com</div>
            <div className="lonardo-muted"><strong>Telefone:</strong> +55 (11) 9 8888-8888</div>
            <div className="lonardo-muted"><strong>LinkedIn:</strong> <a className="lonardo-link" href="https://www.linkedin.com/in/lonardo-almeida" target="_blank" rel="noreferrer">linkedin.com/in/lonardo-almeida</a></div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default LonardoLanding;
