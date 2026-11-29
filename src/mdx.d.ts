declare module "*.mdx" {
  import type { ComponentType, ElementType } from "react";
  import type { PresentationMeta } from "@/types";

  export const meta: PresentationMeta;
  const MDXContent: ComponentType<{ components?: Record<string, ElementType> }>;
  export default MDXContent;
}
