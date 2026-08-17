import perfil from '../assets/perfil.jpg'

function Hero() {
  return (
    <section id="inicio" className="hero">
      <img src={perfil} alt="Foto de Luis Henrique" className="avatar" />
      <h1>Luis Henrique Barbosa Marques</h1>
      <p className="role">Estudante de Sistemas de Informação (2º período) · Analista de Produto no CITi</p>

      <p className="intro">
        Sou estudante de Sistemas de Informação no{' '}
        <a href="https://www2.cin.ufpe.br/" target="_blank" rel="noreferrer">CIn-UFPE</a>{' '}
        e Analista de Produto no CITi, a maior empresa júnior de tecnologia do Brasil.
        No dia a dia, mergulho na realidade de empresas para entender seus problemas
        e transformá-los em soluções digitais sob medida.
      </p>

      <p className="intro">
        Me interesso pela ponte entre negócio e tecnologia: descoberta de problemas
        (discovery), desenvolvimento de produtos digitais, prototipação e programação —
        especialmente desenvolvimento web. Gosto de transformar necessidades reais em
        soluções claras, bem priorizadas e com impacto concreto.
      </p>

      <p className="contato">
        Contato:{' '}
        <a href="mailto:luis.marques@citi.org.br">luis.marques@citi.org.br</a>
      </p>

      <div className="social">
        <a href="https://www.linkedin.com/in/luis-henrique-barbosa-marques" target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="https://github.com/luishbmarques" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://instagram.com/_luis_hbm" target="_blank" rel="noreferrer">Instagram</a>
      </div>
    </section>
  )
}

export default Hero