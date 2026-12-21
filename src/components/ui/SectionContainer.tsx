import { motion } from "framer-motion";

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
  return (
    <section
      id={id}
      className={`min-h-[calc(100dvh-4rem)] py-8 md:py-12 flex flex-col items-center justify-center scroll-mt-16 px-6 ${className}`}
    >
      {/* Title Block */}

      {title && (
        <div className="flex flex-col items-center gap-4 mb-8 md:mb-12">
          <motion.h2
            initial={{ opacity: 0, y: -60 }}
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

      <div className="w-full min-w-0 flex flex-col items-center">
        {id !== "hero" && <div aria-hidden="true" className="orbit-paper-tab"><span data-orbit-hole className="orbit-paper-hole" /></div>}
        <div className="w-full min-w-0 flex justify-center items-center">{children}</div>
      </div>
    </section>
  );
}
