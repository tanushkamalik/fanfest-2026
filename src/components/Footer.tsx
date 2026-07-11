export default function Footer() {
  return (
    <footer className="py-16 text-center border-t border-border">
      <div className="mx-auto max-w-6xl px-6">
        <p className="font-bold tracking-tight text-lg mb-3">
          FAN<span className="text-red">FEST</span> 2026
        </p>
        <p className="text-sm text-muted-2 mb-2">
          August 14–16, 2026 · For creators, by creators.
        </p>
        <p className="text-xs text-muted-2">
          © 2026 FanFest. All rights reserved. |{" "}
          <a href="#" className="hover:text-foreground transition-colors">
            Privacy Policy
          </a>{" "}
          |{" "}
          <a href="#" className="hover:text-foreground transition-colors">
            Contact Us
          </a>
        </p>
      </div>
    </footer>
  );
}
