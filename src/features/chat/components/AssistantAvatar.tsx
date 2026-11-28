import { AssistantRobot } from "./AssistantRobot";

const SIZES = {
  sm: { box: "h-8 w-8", ring: "p-[2px]", robot: "h-[78%] w-[78%]" },
  md: { box: "h-11 w-11", ring: "p-[2px]", robot: "h-[80%] w-[80%]" },
  lg: { box: "h-16 w-16", ring: "p-[3px]", robot: "h-[82%] w-[82%]" },
} as const;

type Props = {
  size: keyof typeof SIZES;
  /** Robot blinks and sways its antenna leaf. */
  animated?: boolean;
  /** Spins the gradient ring, used on the launcher to draw attention. */
  spinning?: boolean;
  /** Shows the green "online" dot. */
  online?: boolean;
};

/** The assistant's avatar: the robot mascot inside a brand gradient ring. */
export function AssistantAvatar({
  size,
  animated = false,
  spinning = false,
  online = false,
}: Props) {
  const { box, ring, robot } = SIZES[size];
  return (
    <span aria-hidden="true" className={`relative inline-flex shrink-0 ${box}`}>
      <span
        className={`absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#7fb77e,#f2a65a,#4b7a55,#f4c542,#7fb77e)] ${
          spinning ? "animate-spin [animation-duration:6s]" : ""
        }`}
      />
      <span
        className={`relative flex h-full w-full items-center justify-center rounded-full ${ring}`}
      >
        <span className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-b from-white to-[#e4f1df]">
          <AssistantRobot animated={animated} className={robot} />
        </span>
      </span>
      {online && (
        <span className="absolute right-0 bottom-0 h-3 w-3 rounded-full bg-[#4cd964] ring-2 ring-white" />
      )}
    </span>
  );
}
