import { AfricaMap } from "@/components/editorial/AfricaMap";

export function WhereWeWork() {
  return (
    <section aria-labelledby="where-title" className="border-b border-rule">
      <div className="wrap grid grid-cols-1 items-center gap-12 py-16 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-5">
          <p className="eyebrow">
            <span className="eyebrow-num">Fig. 1</span> Where our team works
          </p>
          <h2 id="where-title" className="display-md mt-6">One team, ten countries.</h2>
          <p className="mt-5 max-w-[46ch] text-[16px] leading-relaxed text-ink-500">
            Our colleagues work remotely from Ghana, Nigeria, Zambia, Zimbabwe, Tanzania, Rwanda, Cameroon, Burkina Faso,
            Botswana and the United States, so we bring first-hand knowledge of the markets we write about.
          </p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <AfricaMap />
        </div>
      </div>
    </section>
  );
}
