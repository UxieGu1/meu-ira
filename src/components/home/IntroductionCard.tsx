const IntroductionCard = () => {
  return (
    <section className="mb-6">
      <p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-[color:var(--color-primary)]">
        Painel acadêmico
      </p>
      <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-[color:var(--color-text)] sm:text-4xl">
        Seu desempenho acadêmico em um só lugar.
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-[color:var(--color-text-muted)]">
        Organize suas disciplinas, acompanhe sua evolução e mantenha seu IRA sob controle.
      </p>
      <details className="mt-4 max-w-3xl text-sm text-[color:var(--color-text-muted)]">
        <summary className="w-fit cursor-pointer font-medium text-[color:var(--color-primary)]">
          Sobre o Meu IRA
        </summary>
        <div className="mt-3 space-y-3 leading-relaxed">
          <p>
            O Meu IRA é uma calculadora online gratuita do Índice de Rendimento Acadêmico para
            estudantes da Universidade Federal do Ceará (UFC), Campus Quixadá. A ferramenta organiza
            notas e cargas horárias por semestre e calcula o IRA individual.
          </p>
          <p>
            Importe seu histórico escolar em PDF do SIGAA ou cadastre disciplinas manualmente.
            Ciência da Computação, Engenharia da Computação, Sistemas de Informação, Engenharia de
            Software, Design Digital, Redes de Computadores, Inteligência Artificial e
            CiberSegurança estão entre os cursos atendidos. Os dados são processados localmente no
            navegador.
          </p>
        </div>
      </details>
    </section>
  )
}

export default IntroductionCard
