function Footer() {
  const ano = new Date().getFullYear()
  return (
    <footer className="footer">
      <p>© {ano} Luis Henrique Barbosa Marques — CIn / UFPE</p>
    </footer>
  )
}

export default Footer