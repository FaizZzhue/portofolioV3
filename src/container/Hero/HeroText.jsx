import { heroData } from "../../constans";
import ShuffleRoles from "./Shuffle";

const HeroText = () => {
    const { greeting, roles, description } = heroData;

    return (
        <div className="flex flex-col justify-center gap-2 max-w-xl items-center text-white/80">
            <p className="text-3xl font-semibold uppercase">
                {greeting}
            </p>

            <ShuffleRoles
                roles={roles}
                pauseAfter={2000}
                className="text-2xl font-semibold sm:text-3xl"
            />

            <p className="text-center">
                {description}
            </p>
        </div>
    );
};

export default HeroText;