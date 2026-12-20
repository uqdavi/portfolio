function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-800 py-8 text-center text-sm text-slate-500">
      <p>© {year} Davi Silva. Feito com React, TypeScript e Tailwind CSS.</p>
    </footer>
  )
}

export default Footer