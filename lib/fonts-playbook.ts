import { Instrument_Serif } from "next/font/google";

/** The italic display serif on /startup-job-playbook. Its own module, so no other page loads it. */
export const playbookSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-pb-serif",
});
