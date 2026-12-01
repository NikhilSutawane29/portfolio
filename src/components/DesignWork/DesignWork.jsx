import { designProjects, upcomingDesign } from "../../constants";

const DesignWork = () => {
  return (
    <section
      id="designs"
      className="relative px-[12vw] py-24 font-sans md:px-[7vw] lg:px-[16vw]"
    >
      <div className="mb-16 text-center">
        <h2 className="text-4xl font-bold text-white">UI/UX DESIGNS</h2>
        <div className="mx-auto mt-4 h-1 w-32 bg-purple-500"></div>
        <p className="mt-4 text-lg font-semibold text-gray-400">
          A selection of interfaces and digital experiences I have designed
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {designProjects.map((design) => (
          <article
            key={design.id}
            className="overflow-hidden rounded-2xl border border-white/15 bg-gray-900 shadow-2xl shadow-purple-950/30 transition-transform duration-300 hover:-translate-y-2"
          >
            <div className="flex aspect-[4/3] items-center justify-center bg-[#151126] p-3 sm:p-4">
              <img
                src={design.image}
                alt={`${design.title} design preview`}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex items-center justify-between gap-4 p-5 sm:p-6">
              <h3 className="text-lg font-semibold text-white sm:text-xl">
                {design.title}
              </h3>
              {design.url ? (
                <a
                  href={design.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-lg border border-purple-400 bg-purple-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-purple-600"
                >
                  View design
                  <span aria-hidden="true" className="ml-2">
                    &rarr;
                  </span>
                </a>
              ) : (
                <span className="shrink-0 rounded-full border border-purple-400/50 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-300">
                  Sample concept
                </span>
              )}
            </div>
          </article>
        ))}

        <article className="flex min-h-[23rem] flex-col items-center justify-center rounded-2xl border border-dashed border-purple-400/70 bg-gray-900/70 p-6 text-center shadow-[0_0_20px_1px_rgba(130,69,236,0.15)] sm:p-8">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-purple-400/70 bg-purple-500/10 text-3xl text-purple-300">
            +
          </div>
          <span className="mt-6 text-sm font-medium uppercase tracking-wider text-purple-300">
            {upcomingDesign.category}
          </span>
          <h3 className="mt-3 text-xl font-semibold text-white sm:text-2xl">
            {upcomingDesign.title}
          </h3>
          <p className="mx-auto mt-4 max-w-md text-gray-400">
            {upcomingDesign.description}
          </p>
        </article>
      </div>
    </section>
  );
};

export default DesignWork;
