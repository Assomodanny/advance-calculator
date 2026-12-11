import Keypad from "../components/Keypad";
import { scientificButtons, standardButtons } from "../data/buttons";

export default function ScientificPage({ onPress }: { onPress: (key: string) => void }) {
  return (
    <>
      <Keypad buttons={scientificButtons} onPress={onPress} compact />
      <Keypad buttons={standardButtons} onPress={onPress} />
    </>
  );
}