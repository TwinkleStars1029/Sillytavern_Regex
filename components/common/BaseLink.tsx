import type { AnchorHTMLAttributes } from "react";
import { withBasePath } from "@/lib/paths";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
};

export default function BaseLink({ href, ...props }: Props) {
  return <a href={withBasePath(href)} {...props} />;
}
