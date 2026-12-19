/**
 * @file index.jsx
 * @description Shared return-to-top control respecting the current motion preference.
 * @module components/navigation/BackToTopButton
 */
import {
  BackToTopButton as UskBackToTopButton,
  Icon,
} from "@sanderson-technology-enterprises/ste-usk-react";
import { useResponsive } from "assets/context/responsive/ResponsiveContext";

/** @returns {JSX.Element} Return-to-top control using the filled surface's semantic foreground. */
export default function BackToTopButton() {
  const { reducedMotion } = useResponsive();
  return (
    <UskBackToTopButton
      className="back-to-top"
      threshold={300}
      behavior={reducedMotion ? "auto" : "smooth"}
      icon={<Icon name="arrow-up" variant="monochrome" size="1.25rem" />}
    />
  );
}
