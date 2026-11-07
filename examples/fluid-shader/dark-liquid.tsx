import FluidShader from "@/packages/fluid-shader/fluid-shader";

export default function DarkLiquid() {
  return (
    <FluidShader
      color="#0d9973"
      accentColor="#8cf2bf"
      backgroundColor="#0a0a0c"
      elevation={2}
      glossiness={80}
      className="h-[360px] w-full overflow-hidden rounded-lg"
    />
  );
}
