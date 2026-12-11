import Section from "../Section";
import Countdown from "../Countdown";
import TimeSince from "../TimeSince";
export default function CountdownSection({
  background,
}: {
  background?: string;
}) {
  return (
    <>
      <Section
        className="countdown-section countdown-section--future"
        background={background}
        eyebrow="This timer is running too fast right 👀"
        title="Okay, but how long until this actually happens?"
      >
        <Countdown />
      </Section>
      <Section
        className="countdown-section countdown-section--since"
        background={background}
        // eyebrow="It all began on May 11, 2018 at 4:30 PM 💛"
        title="Also, how long has it been 🌚?"
      >
        <TimeSince />
      </Section>
    </>
  );
}
