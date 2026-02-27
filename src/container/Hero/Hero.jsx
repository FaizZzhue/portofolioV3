import HeroText from "./HeroText";

const Hero = () => {
    return (
        <section
            id="hero"
            className="relative min-h-screen overflow-hidden bg-white dark:bg-pink-200"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-50/60 via-white to-white dark:from-pink-950/20 dark:via-pink-300 dark:to-pink-400"
            />

            <div className="relative z-10 mx-auto flex min-h-screen flex-col items-center justify-center gap-12 px-6 py-24 md:flex-row md:gap-16 lg:px-8">
                <HeroText />
            </div>
        </section>
    );
};

export default Hero;