import { ServiceCards } from "./service-cards";

export function ServiceSection() {
  return (
    <section
      id="services"
      className="mt-14 rounded-3xl bg-slate-50 p-6 shadow-sm md:mt-16 md:p-8"
    >
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">
            Nos services
          </p>
          <h2 className="mt-1 text-xl font-semibold md:text-2xl">
            Une équipe à vos côtés, au quotidien.
          </h2>
        </div>
        <p className="max-w-md text-sm text-slate-600">
          Nous combinons présence humaine, accompagnement administratif et
          suivi régulier pour sécuriser le maintien à domicile.
        </p>
      </div>

      <div className="flex ">
        <ServiceCards />
      </div>
    </section>
  );
}
