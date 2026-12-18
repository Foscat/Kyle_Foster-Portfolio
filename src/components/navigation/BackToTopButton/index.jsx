/**
 * @file index.jsx
 * @description Shared return-to-top control respecting the current motion preference.
 * @module components/navigation/BackToTopButton
 */
import { BackToTopButton as UskBackToTopButton } from "@sanderson-technology-enterprises/ste-usk-react";
import { useResponsive } from "assets/context/responsive/ResponsiveContext";

/** @returns {JSX.Element} Responsive return-to-top control. */
export default function BackToTopButton() {
  const { reducedMotion } = useResponsive();
  return (
    <UskBackToTopButton
      className="back-to-top"
      threshold={300}
      behavior={reducedMotion ? "auto" : "smooth"}
    />
  );
}
