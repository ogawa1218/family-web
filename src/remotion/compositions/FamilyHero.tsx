import { AbsoluteFill, Img, interpolate, useCurrentFrame, staticFile } from "remotion";
import React from "react";

// Family Hero Video Composition
export const FamilyHero: React.FC = () => {
    const frame = useCurrentFrame();
    const durationInFrames = 300; // 10 seconds at 30fps

    // Ken Burns Effect: Zoom In + Subtle Rotation
    const scale = interpolate(frame, [0, durationInFrames], [1, 1.15], {
        extrapolateRight: "clamp",
    });

    const rotate = interpolate(frame, [0, durationInFrames], [0, 2], {
        extrapolateRight: "clamp",
    });

    // Fade In Text
    const opacity = interpolate(frame, [30, 60], [0, 1], {
        extrapolateRight: "clamp",
    });

    const textTranslateY = interpolate(frame, [30, 60], [20, 0], {
        extrapolateRight: "clamp",
    });

    return (
        <AbsoluteFill className="bg-[#Fdfbf7] flex items-center justify-center overflow-hidden">

            {/* Background Image with Ken Burns */}
            <AbsoluteFill style={{ transform: `scale(${scale}) rotate(${rotate}deg)` }}>
                <Img
                    // Using staticFile to load from public folder
                    src={staticFile("family_hero.png")}
                    style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                    }}
                />
            </AbsoluteFill>

            {/* Overlay for warmth */}
            <AbsoluteFill className="bg-orange-50/20 mix-blend-overlay" />

            {/* Title Text removed to avoid overlap with website overlay */}

        </AbsoluteFill>
    );
};
