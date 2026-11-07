import FluidShader from "@/packages/fluid-shader/fluid-shader";

export default function Calm() {
  return (
    <FluidShader
      color="#fa8c3d"
      accentColor="#fccc73"
      backgroundColor="#fff7ed"
      speed={0.25}
      complexity={0.3}
      scale={1.4}
      className="h-[360px] w-full overflow-hidden rounded-lg"
    />
  );
}
