import sesau1 from '../assets/sesau-1.png'
import sesau2 from '../assets/sesau-2.png'
import ip1 from '../assets/ip-1.png'

const projetos = [
  {
    nome: 'Redesign do Prontuário Eletrônico SESAU',
    disciplina: 'Concepção de Artefatos Digitais (CAD)',
    descricao: 'Projeto de reestruturação e redesenho da interface do Prontuário Eletrônico da Secretaria de Saúde do Recife (SESAU), voltado à rede pública municipal. A proposta parte de dois problemas centrais: a fragmentação entre os sistemas de saúde e a baixa usabilidade das ferramentas usadas no atendimento.',
    objetivo: 'Oferecer aos profissionais de saúde — médicos e enfermeiros — um acesso centralizado, contínuo e ágil ao histórico clínico do paciente, reduzindo o tempo gasto navegando entre sistemas e tornando o cuidado mais eficiente durante o atendimento.',
    imagens: [sesau1, sesau2],
    tecnologias: ['Figma', 'UX/UI'],
    repo: '',
  },
 {
    nome: 'CIn-Saída',
    disciplina: 'Introdução à Programação (IP)',
    descricao: 'Jogo 2D de labirinto em que o jogador explora o mapa em busca de chaves escondidas. Ao reunir todas as chaves, a saída surge em um ponto aleatório do labirinto, e é preciso encontrá-la antes que o tempo acabe. Pelo caminho há coletáveis que mudam a jogada: o relógio, que adiciona tempo, e a bota, que aumenta a velocidade do personagem.',
    objetivo: 'Encontrar a saída do labirinto dentro do tempo limite, reunindo as chaves e aproveitando os coletáveis. O jogo conta com três níveis de dificuldade, que variam o tempo disponível para escapar.',
    imagens: [ip1],
    tecnologias: ['Python', 'Pygame'],
    repo: 'https://github.com/lmps-dev/CIn-Saida',
  },
]

function Projeto({ p }) {
  return (
    <article className="projeto">
      <h3>{p.nome}</h3>
      <p className="projeto-disc">Disciplina: {p.disciplina}</p>
      <p>{p.descricao}</p>
      <p><strong>Objetivo:</strong> {p.objetivo}</p>

      {p.repo && (
        <p className="projeto-links">
          <a href={p.repo} target="_blank" rel="noreferrer">Repositório</a>
        </p>
      )}

      {p.tecnologias.length > 0 && (
        <p className="techs">
          {p.tecnologias.map((t) => <span key={t} className="chip">{t}</span>)}
        </p>
      )}

      <div className="shots">
        {p.imagens.length > 0 ? (
          p.imagens.map((src, i) => (
            <img key={i} src={src} alt={`Print do projeto ${p.nome}`} />
          ))
        ) : (
          <div className="shot-placeholder">[Adicionar print(s) da interface/protótipo]</div>
        )}
      </div>
    </article>
  )
}

function Portfolio() {
  return (
    <section id="portfolio" className="portfolio">
      <h2>Portfólio</h2>
      <div className="projetos-lista">
        {projetos.map((p) => <Projeto key={p.nome} p={p} />)}
      </div>
    </section>
  )
}

export default Portfolio