import result2 from "../../../assets/fast/result-2.webp";
import result3 from "../../../assets/fast/result-3.webp";
import result4 from "../../../assets/fast/result-4.webp";

const resultImages = [import.meta.env.BASE_URL + "organic-result-1.png", result2, result3, result4];

export default function OrganicResults() {
  return (
    <section
      aria-labelledby="organic-results-heading"
      className="mx-auto w-full max-w-[1240px] px-[18px] pt-1 pb-7 text-center sm:px-6 sm:pb-10"
    >
      <h2 data-reveal
        id="organic-results-heading"
        className="mb-5 text-[clamp(20px,3vw,34px)] leading-tight font-extrabold text-[#1b1f58] sm:mb-7"
      >
        Just Check These{" "}
        <span className="bg-[linear-gradient(90deg,#351bde,#1fb45a)] bg-clip-text text-transparent">
          Result
        </span>
      </h2>

      <div className="-mx-[18px] flex snap-x snap-mandatory gap-3 overflow-x-auto px-[18px] pb-3 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 lg:grid-cols-4 lg:gap-3">
        {resultImages.map((image, index) => (
          <article
            key={image}
            className="min-w-[78vw] snap-center overflow-hidden rounded-[14px] border border-[#dfe8e1] bg-white p-1.5 shadow-[0_14px_35px_-18px_#1d4e2f55] transition-transform duration-300 hover:-translate-y-1 sm:min-w-0 sm:rounded-[16px]"
          >
            <img
              src={image}
              alt={`Organic selling result ${index + 1}`}
              loading="lazy"
              decoding="async"
              width="1200"
              height="900"
              className="block aspect-[4/3] w-full rounded-[10px] bg-[#eef3ef] object-contain sm:aspect-[16/11]"
            />
          </article>
        ))}
      </div>
    </section>
  );
}
