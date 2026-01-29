import { Composition } from "remotion";
import { FamilyHero } from "./compositions/FamilyHero";
import React from 'react';
import "../app/globals.css"; // Import global styles (Tailwind)

export const RemotionRoot: React.FC = () => {
    return (
        <>
            <Composition
                id="FamilyHero"
                component={FamilyHero}
                durationInFrames={300} // 10 sec
                fps={30}
                width={1920}
                height={1080}
                defaultProps={{}}
            />
        </>
    );
};
