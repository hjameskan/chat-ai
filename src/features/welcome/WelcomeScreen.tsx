import { RiChat1Line, RiMailOpenLine, RiPencilLine, RiTimelineView } from "react-icons/ri";
import { QuickstartCard } from "./QuickstartCard";

// Card copy is from the design; the prompts each card sends are ours (the
// design doesn't specify them).
const quickstarts = [
  {
    title: "Draft email",
    description: "Generate email for any occasion you need.",
    prompt: "Help me draft an email. Ask me what it's for and who it's to.",
    icon: <RiMailOpenLine />,
    iconClassName: "bg-indigo-50 text-indigo-700",
  },
  {
    title: "Write an Essay",
    description: "Generate essay for any occasion you need.",
    prompt: "Help me write an essay. Ask me about the topic, length and audience.",
    icon: <RiPencilLine />,
    iconClassName: "bg-green-50 text-green-700",
  },
  {
    title: "Planning",
    description: "Plan for any occasion, from holiday to family.",
    prompt: "Help me make a plan. Ask me what I'm planning and any constraints.",
    icon: <RiTimelineView />,
    iconClassName: "bg-fuchsia-50 text-fuchsia-600",
  },
  {
    title: "Assistant",
    description: "Become your personal assistant. Helping you.",
    prompt: "Be my personal assistant. Ask me what I need help with today.",
    icon: <RiChat1Line />,
    iconClassName: "bg-amber-50 text-orange-500",
  },
];

type WelcomeScreenProps = {
  onSelectPrompt: (prompt: string) => void;
};

export function WelcomeScreen({ onSelectPrompt }: WelcomeScreenProps) {
  return (
    <section className="flex flex-col gap-16 lg:gap-20" aria-labelledby="welcome-title">
      <h1 id="welcome-title" className="text-2xl font-medium text-neutral-600 md:text-3xl">
        <span className="font-semibold text-neutral-900">Hey, I’m Chat AI.</span> Your AI assistant
        and companion for any occasion.
      </h1>
      <div className="grid grid-cols-2 gap-4 md:gap-8 lg:grid-cols-4 lg:gap-4">
        {quickstarts.map(({ prompt, ...card }) => (
          <QuickstartCard key={card.title} {...card} onSelect={() => onSelectPrompt(prompt)} />
        ))}
      </div>
    </section>
  );
}
