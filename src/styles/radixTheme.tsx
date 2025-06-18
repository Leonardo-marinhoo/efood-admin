import { Theme } from "@radix-ui/themes";

// Mapeamento do theme.ts para Radix Theme
export const radixThemeConfig = {
  accentColor: "red" as const, // Usando red para aproximar do primary #EA1D2C
  grayColor: "gray" as const, // Para backgrounds e bordas
  radius: "medium" as const,
  scaling: "100%" as const,
  appearance: "light" as const,
};

export function RadixThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Theme
      accentColor={radixThemeConfig.accentColor}
      grayColor={radixThemeConfig.grayColor}
      radius={radixThemeConfig.radius}
      scaling={radixThemeConfig.scaling}
      appearance={radixThemeConfig.appearance}
    >
      {children}
    </Theme>
  );
}
