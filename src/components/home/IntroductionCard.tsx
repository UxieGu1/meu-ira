const IntroductionCard = () => {
  return (
    <section className="mb-5 rounded-lg border border-[color:var(--info-border)] bg-[var(--info-bg)] p-[15px] text-justify text-[color:var(--info-text)] transition-colors duration-300 [&>p+p]:mt-3">
      <h2 className="mb-3 font-bold">Meu IRA</h2>
      <p>
        Calcule seu <strong>IRA (Índice de Rendimento Acadêmico)</strong> da{' '}
        <strong>UFC - Campus Quixadá (Universidade Federal do Ceará)</strong>
        de forma rápida e precisa com nossa ferramenta online gratuita. Esta calculadora de IRA
        permite que estudantes da UFC calculem automaticamente seu rendimento acadêmico com base nas
        notas e créditos das disciplinas cursadas.
      </p>
      <p>
        A <strong>calculadora de IRA UFC Online</strong> suporta importação direta do histórico
        escolar em PDF do SIGAA, facilitando o cálculo do IRA individual e comparação com a média do
        curso. Ideal para estudantes de
        <strong>Ciência da Computação</strong>, <strong>Engenharia da Computação</strong>,{' '}
        <strong>Sistemas de Informação</strong>,<strong>Engenharia de Software</strong>,{' '}
        <strong>Design Digital</strong>, <strong>Redes de Computadores</strong>,{' '}
        <strong>Inteligência Artificial</strong> e <strong>CiberSegurança</strong> da UFC de
        Quixadá.
      </p>
      <p>
        <strong>Características da ferramenta:</strong> Cálculo automático do IRA, importação de
        histórico SIGAA, comparação com média do curso, interface intuitiva, processamento local
        (dados seguros), suporte a múltiplos semestres e disciplinas da grade curricular UFC.
      </p>
    </section>
  )
}

export default IntroductionCard
