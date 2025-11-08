export function Footer() {
  return (
    <footer className="border-t py-4">
      <div className="container text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Accounting UI. All rights reserved.
      </div>
    </footer>
  );
}

