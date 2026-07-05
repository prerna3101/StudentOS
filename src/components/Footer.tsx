
const Footer = () => {
  return (
    <footer className="flex flex-col items-center justify-between gap-3 border-t border-border bg-surface px-4 py-4 sm:flex-row sm:px-8">
      <p className="text-xs text-text-secondary sm:text-sm">
        © {new Date().getFullYear()} StudentOS
      </p>
    </footer>
  );
};

export default Footer;
