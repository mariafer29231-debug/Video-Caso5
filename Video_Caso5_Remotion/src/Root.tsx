import React from "react";
import { Composition } from "remotion";
import { Caso5 } from "./Video";

export const Root: React.FC = () => {
  return (
    <Composition
      id="Caso5"
      component={Caso5}
      durationInFrames={2700}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
