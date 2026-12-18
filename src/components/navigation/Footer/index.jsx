/**
 * @file index.jsx
 * @description Shared STE footer with profile links, clipboard contact, and visit privacy.
 * @module components/navigation/Footer
 */
import { Link } from "react-router";
import { Footer as UskFooter, Layout } from "@sanderson-technology-enterprises/ste-usk-react";
import { PageRoute } from "types/navigation.types";
import { Variant } from "types/ui.types";
import { useClipboard } from "assets/hooks";
import { Btn } from "components/ui";
import "./styles.css";

/**
 * Provide consistent site closure and accessible contact actions.
 * @returns {JSX.Element} Shared footer landmark.
 */
export default function Footer() {
  const clipboard = useClipboard();

  return (
    <UskFooter
      className="site-footer"
      copyright="Kyle Foster"
      actions={
        <Layout.Cluster gap={2}>
          <Btn
            variant={Variant.SUBTLE}
            href="https://github.com/Foscat"
            target="_blank"
            rel="noopener noreferrer"
            ariaLabel="Visit GitHub profile"
            tooltip="GitHub"
          >
            <span
              className="portfolio-social-mark portfolio-social-mark--github"
              aria-hidden="true"
            />
          </Btn>
          <Btn
            variant={Variant.SUBTLE}
            href="https://linkedin.com/in/kylefoster-dev"
            target="_blank"
            rel="noopener noreferrer"
            ariaLabel="Visit LinkedIn profile"
            tooltip="LinkedIn"
          >
            <span
              className="portfolio-social-mark portfolio-social-mark--linkedin"
              aria-hidden="true"
            />
          </Btn>
          <Btn
            variant={Variant.SUBTLE}
            href="mailto:fosterkyle6456@gmail.com"
            icon="mail"
            ariaLabel="Send email"
            tooltip="Email"
          />
        </Layout.Cluster>
      }
    >
      <Layout.Stack gap={2}>
        <p className="site-footer_notice">
          Limited technical visit data is logged for site security.{" "}
          <Link to={PageRoute.PRIVACY}>Visitor privacy details</Link>
        </p>
        <Btn
          text="Contact me at (469) 410-5286"
          ariaLabel="Copy phone number to clipboard"
          variant={Variant.SUBTLE}
          tooltip={clipboard.copied ? "Phone number copied!" : "Copy phone number"}
          onClick={() => clipboard.copy("4694105286")}
        />
        <span className="sr-only" aria-live="polite">
          {clipboard.copied ? "Phone number copied." : ""}
        </span>
      </Layout.Stack>
    </UskFooter>
  );
}
