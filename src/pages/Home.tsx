import { Portfolio } from "../components/Portfolio";
import {
  Domains,
  Philosophy,
  Roadmap,
  Story,
  Founders,
  Contact,
} from "../components/Studio";
import { Sequence } from "../components/Sequence";
export default function Home() {
  return (
    <>
      <Sequence />
      <Portfolio />
      <Domains />
      <Philosophy />
      <Roadmap />
      <Story />
      <Founders />
      <Contact />
    </>
  );
}
