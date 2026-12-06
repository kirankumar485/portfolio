import type { Config } from "tailwindcss";
export default { content:["./app/**/*.tsx","./components/**/*.tsx"],
 theme:{extend:{colors:{ink:"#080808",lime:"#c6ff1a",volt:"#8b3dff"},fontFamily:{display:["var(--font-display)"],body:["var(--font-body)"]}}},plugins:[]} satisfies Config;
