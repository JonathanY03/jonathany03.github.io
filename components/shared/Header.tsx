import Link from "next/link";

const Header = () => {
    return (
        <header className="fixed top-0 flex w-full items-center justify-between bg-[var(--background)] px-8 py-4">
            <Link href="/" className="hover:underline">Home</Link>
            <nav className="space-x-4">
                <Link href="/tools" className="hover:underline">Tools</Link>
                <Link href="/projects" className="hover:underline">Projects</Link>
                <Link href="/resume" className="hover:underline">Resume</Link>
            </nav>
        </header>
    );
}

export default Header;
