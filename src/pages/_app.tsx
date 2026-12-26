import "@unocss/reset/normalize.css";
import "@/common/ui/layout/styles/fonts.css";
import "@/common/ui/layout/styles/theme.css";
import { OpenSourcePage } from "@/features/open-source/page";

export type { NextPageWithLayout } from "@/layout/active-app";

// Do not mount the active app, wallet providers, store, or route component.
// Keep this boundary even when middleware is bypassed by client navigation.
export default function RootLayout() {
  return <OpenSourcePage />;
}
