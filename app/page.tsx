import { ThemeToggle } from "./theme-toggle";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white
    dark:bg-black text-black dark:text-white transition-all duration-300">
      <div className="max-w-3xl text-center space-y-10">
        <h1 className="text-6xl font-semibold">Next Js</h1>
        <ThemeToggle />
      </div>
    </div>
  );
}
