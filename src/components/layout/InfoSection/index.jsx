/**
 * @file index.jsx
 * @description Semantic portfolio content section backed by STE-USK-React disclosure and layout primitives.
 * @module components/layout/InfoSection
 */
import {
  Card,
  ContentSection,
  Icon,
  Layout,
} from "@sanderson-technology-enterprises/ste-usk-react";
import "./styles.css";

/**
 * Renders a named collapsible case-study section or an untitled content surface.
 * @param {Object} props - Section configuration.
 * @param {string} [props.title] - Visible section title.
 * @param {string} [props.subtitle] - Supporting description.
 * @param {string} [props.sectionTag] - Optional section category.
 * @param {string} [props.icon] - Canonical themed icon identifier.
 * @param {string} [props.className] - Additional layout class names.
 * @param {string} [props.id] - Stable section anchor.
 * @param {React.ReactNode} props.children - Section content.
 * @returns {JSX.Element} Semantic shared content surface.
 */
export default function InfoSection({
  title = "",
  subtitle = "",
  sectionTag = "",
  icon,
  className = "",
  id,
  children,
  ...restProps
}) {
  const heading = title || subtitle || sectionTag;
  const classes = `info-section ${className}`.trim();
  const body = (
    <Layout.Stack className="info-content" gap={4}>
      {children}
    </Layout.Stack>
  );
  if (!heading)
    return (
      <Card as="section" id={id} className={classes} {...restProps}>
        {body}
      </Card>
    );
  return (
    <ContentSection
      id={id}
      className={classes}
      title={heading}
      subtitle={title ? subtitle : undefined}
      eyebrow={sectionTag && sectionTag !== heading ? sectionTag : undefined}
      icon={icon ? <Icon name={icon} size="1.75rem" /> : undefined}
      collapsible
      defaultExpanded
      {...restProps}
    >
      {body}
    </ContentSection>
  );
}
