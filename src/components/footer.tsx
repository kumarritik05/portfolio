export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-transparent">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center items-center h-16">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Ritik Kumar. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}