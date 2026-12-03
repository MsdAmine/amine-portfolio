import type { ComponentPropsWithoutRef } from "react";
import { Link } from "react-router";

type Props = ComponentPropsWithoutRef<"a"> & {
  preventScrollReset?: boolean;
  state?: unknown;
};

export default function SiteLink({ href, download, preventScrollReset, state, ...props }: Props) {
  const internal = href?.startsWith("/") && !href.startsWith("//") && !/\.[a-z0-9]{1,8}(?:[?#]|$)/i.test(href);
  if (href && internal && !download) {
    return <Link to={href} preventScrollReset={preventScrollReset} state={state} {...props} />;
  }
  return <a href={href} download={download} {...props} />;
}
