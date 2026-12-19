/**
 * @file index.jsx
 * @description Accessible light and dark mode controls using shared STE buttons and artwork.
 * @module components/features/ThemeToggle
 */
import { Button, Icon, Layout } from "@sanderson-technology-enterprises/ste-usk-react";
import { useTheme } from "assets/context/ThemeContext.jsx";

/**
 * Renders named light and dark choices, or a compact one-click toggle for the header.
 * @param {Object} props - Control presentation.
 * @param {string} [props.size="md"] - Button size.
 * @param {boolean} [props.compact=false] - Shows the selected mode and switches directly to the other mode.
 * @returns {JSX.Element} Accessible theme selector.
 */
export default function ThemeToggle({ size = "md", compact = false }) {
  const { theme, setTheme, toggleTheme, surfaceLevel } = useTheme();
  const controlSize = ["sm", "md", "lg"].includes(size) ? size : "md";
  if (compact) {
    const dark = theme === "dark";
    const label = dark ? "Dark" : "Light";
    const action = `Switch to ${dark ? "light" : "dark"} mode`;
    return (
      <Button
        aria-label={`${label} mode selected. ${action}`}
        size={controlSize}
        variant="neutral"
        surfaceLevel={surfaceLevel}
        tooltip={action}
        tooltipPlacement="bottom"
        leftIcon={<Icon name={dark ? "moon" : "sun"} size="1.1rem" />}
        onClick={toggleTheme}
      >
        {label}
      </Button>
    );
  }
  return (
    <Layout.Cluster as="div" role="group" aria-label="Theme selector" gap={2}>
      <Button
        aria-label="Light theme"
        aria-pressed={theme === "light"}
        size={controlSize}
        variant={theme === "light" ? "primary" : "neutral"}
        surfaceLevel={surfaceLevel}
        tooltip="Light theme"
        leftIcon={
          <Icon name="sun" variant={theme === "light" ? "monochrome" : undefined} size="1.2rem" />
        }
        onClick={() => setTheme("light")}
      >
        Light
      </Button>
      <Button
        aria-label="Dark theme"
        aria-pressed={theme === "dark"}
        size={controlSize}
        variant={theme === "dark" ? "primary" : "neutral"}
        surfaceLevel={surfaceLevel}
        tooltip="Dark theme"
        leftIcon={
          <Icon name="moon" variant={theme === "dark" ? "monochrome" : undefined} size="1.2rem" />
        }
        onClick={() => setTheme("dark")}
      >
        Dark
      </Button>
    </Layout.Cluster>
  );
}
