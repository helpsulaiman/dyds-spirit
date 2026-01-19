export default function Footer() {
    return (
        <footer className="w-full py-8 mt-20 border-t border-foreground/10 glass">
            <div className="container mx-auto px-6 text-center">
                <p className="text-muted-foreground text-sm">
                    &copy; {new Date().getFullYear()} DYD's Spirit. All rights reserved.
                </p>
                <p className="text-muted-foreground/80 text-xs mt-2">
                    Thinking Beyond The Normal
                </p>
                <p className="text-muted-foreground/60 text-[10px] mt-4 flex items-center justify-center gap-1">
                    Made with <span className="text-red-500">♥</span> by <a href="https://linktr.ee/helpsulaiman" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">helpsulaiman</a>
                </p>
            </div>
        </footer>
    );
}
