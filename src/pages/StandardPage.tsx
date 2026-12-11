import Keypad from "../components/Keypad";
import { standardButtons } from "../data/buttons";

export default function StandardPage({ onPress }: { onPress: (key: string) => void }) {
  return <Keypad buttons={standardButtons} onPress={onPress} />;
}