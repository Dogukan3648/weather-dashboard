function Footer(){
    const currentYear = new Date().getFullYear();
    return (
      <footer className="border-t border-slate-200 py-6">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <p className="text-sm text-slate-500">
            © {currentYear} Weather Dashboard. Built with React and Tailwind
            CSS.
          </p>
        </div>
      </footer>
    );
}

export default Footer;