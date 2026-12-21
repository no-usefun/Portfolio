import { motion } from "framer-motion";

const decks: Record<string, { number: string; name: string; code: string }> = {
 hero:{number:"01",name:"Command Bridge",code:"NAV"},
 about:{number:"02",name:"Crew Quarters",code:"CREW"},
 "featured-projects":{number:"03",name:"Engineering Bay",code:"ENG"},
 "other-projects":{number:"04",name:"Research Laboratory",code:"R&D"},
 experience:{number:"05",name:"Mission Operations",code:"OPS"},
 blog:{number:"06",name:"Captain's Log",code:"LOG"},
 contributions:{number:"07",name:"Telemetry Control",code:"TEL"},
 contact:{number:"08",name:"Communications Deck",code:"COM"}
};

interface Props {
  children: React.ReactNode;
  className?: string;
  id?: string;
  title?: string;
  showDivider?: boolean;
}

export default function SectionContainer({
  children,
  className = "",
  id,
  title,
  showDivider = true,
}: Props) {
  const deck = id ? decks[id] : undefined;
  return (
    <section
      id={id}
      data-deck={deck?.code}
      className={`ship-deck min-h-[calc(100dvh-4rem)] py-8 md:py-12 flex flex-col items-center justify-center scroll-mt-16 px-6 ${className}`}
    >
      <div className="ship-deck-inner w-full min-w-0 flex flex-col items-center">
      {deck && <>
        <div className="ship-hull" aria-hidden="true"><span className="ship-rib ship-rib-left"/><span className="ship-rib ship-rib-right"/><span className="ship-bulkhead ship-bulkhead-top"/><span className="ship-bulkhead ship-bulkhead-bottom"/><span className="ship-hull-plate ship-hull-plate-top"/><span className="ship-hull-plate ship-hull-plate-bottom"/></div>
        <div className="ship-deck-label"><span>DECK {deck.number}</span><span>{deck.name}</span><span aria-hidden="true" className="ship-status-dot"/></div>
      </>}
      {/* Title Block */}

      {title && (
        <div className="ship-section-title relative flex flex-col items-center gap-3 mb-6 md:mb-8">
          <motion.h2
            initial={{ opacity: 0, y: -8 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-3xl md:text-4xl font-bold tracking-wide text-center"
          >
            {title}
          </motion.h2>

          {showDivider && (
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true, amount: 0.3 }}
              className="h-[3px] max-w-[min(400px,75vw)] bg-blue-500"
            />
          )}
        </div>
      )}

      {/* Section Content */}

      <div className="relative w-full min-w-0 flex justify-center items-center">
        <div className="orbit-card-group relative w-full min-w-0 flex justify-center items-center" data-orbit-card={id !== "hero" ? "" : undefined}>
          {children}
        </div>
      </div>
      </div>
    </section>
  );
}
