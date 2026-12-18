/**
 * @file index.jsx
 * @description Accessible light and dark mode controls using shared STE buttons and artwork.
 * @module components/features/ThemeToggle
 */
import { Button, Icon, Layout } from "@sanderson-technology-enterprises/ste-usk-react";
import { useTheme } from "assets/context/ThemeContext.jsx";

/**
 * Renders the two explicitly selectable color modes.
 * @param {Object} props - Control presentation.
 * @param {string} [props.size="md"] - Button size.
 * @returns {JSX.Element} Accessible theme selector.
 */
export default function ThemeToggle({ size = "md" }) {
  const { theme, setTheme, surfaceLevel } = useTheme();
  const controlSize = ["sm", "md", "lg"].includes(size) ? size : "md";
  return (
    <Layout.Cluster as="div" role="group" aria-label="Theme selector" gap={2}>
      <Button
        aria-label="Light theme"
        aria-pressed={theme === "light"}
        size={controlSize}
        variant={theme === "light" ? "primary" : "neutral"}
        surfaceLevel={surfaceLevel}
        iconOnly={
          <Icon name="sun" variant={theme === "light" ? "monochrome" : undefined} size="1.2rem" />
        }
        onClick={() => setTheme("light")}
      />
      <Button
        aria-label="Dark theme"
        aria-pressed={theme === "dark"}
        size={controlSize}
        variant={theme === "dark" ? "primary" : "neutral"}
        surfaceLevel={surfaceLevel}
        iconOnly={
          <Icon name="moon" variant={theme === "dark" ? "monochrome" : undefined} size="1.2rem" />
        }
        onClick={() => setTheme("dark")}
      />
    </Layout.Cluster>
  );
}
