// The Hundred-Play Pitch Jam — Door-to-Door Dragon
// One original game pitch in exactly four lines: Name, Hook, Core loop,
// Why replay. Writes it to /output/entry.txt, byte-identical every run.
// Chosen from 8 variants: the hook carries its own tension (every sale
// makes your next fire more expensive), the loop is timed and vivid
// (knock, read the fear, pitch before the sneeze timer hits zero), and
// the replay reason is two concrete systems at once — a reshuffled
// village plus a sales ledger that carries over between runs, so the
// hundredth play still has a grudge you made yourself.
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "Door-to-Door Dragon\n" +
  "You are a dragon selling fire insurance to a village that keeps rebuilding in wood, and every policy you sell makes your next accidental fire more expensive.\n" +
  "In the first thirty seconds you knock on one door, read the owner's fear — thatch, candles, a forge next door — and pitch a policy before your sneeze timer hits zero.\n" +
  "The village reshuffles every run — new streets, new fears, new holdouts who remember your last visit — and your sales ledger carries over, so each village inherits the last one's grudges and premiums.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
