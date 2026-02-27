import { useState, useCallback } from "react";
import Shuffle from "../../components/ui/Shuffle";

const ShuffleRoles = ({
    roles = [],
    className = "",
    pauseAfter = 2000,
}) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [key, setKey] = useState(0); 

    const handleComplete = useCallback(() => {
        setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % roles.length);
            setKey((prev) => prev + 1);
        }, pauseAfter);
    }, [roles.length, pauseAfter]);

    if (!roles.length) return null;

    return (
        <Shuffle
            key={key}
            text={roles[currentIndex]}
            tag="h2"
            textAlign="center"
            shuffleDirection="up"
            duration={0.4}
            stagger={0.025}
            animationMode="evenodd"
            triggerOnce={true}
            triggerOnHover={false}
            startOnVisible={true}
            onShuffleComplete={handleComplete}
            className={className}
        />
    );
};

export default ShuffleRoles;