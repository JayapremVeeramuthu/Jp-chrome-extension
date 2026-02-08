const Footer = () => (
  <footer className="border-t border-border py-8 px-4 text-center">
    <p className="text-sm text-muted-foreground">
      © {new Date().getFullYear()} Zenver OS | Created by{" "}
      <a
        href="https://jayapremvportfolio.vercel.app/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary hover:underline font-medium"
      >
        Jayaprem V
      </a>
      .
    </p>
  </footer>
);

export default Footer;
