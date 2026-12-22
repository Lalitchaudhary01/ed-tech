import { permanentRedirect } from "next/navigation";

export default function LegacyPartnersRedirect() {
  permanentRedirect("/partner-with-us");
}
