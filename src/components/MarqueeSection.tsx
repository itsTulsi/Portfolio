import React, { useEffect, useRef, useState } from 'react';

const MARQUEE_IMAGES = [
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/1b8ef690-efca-480f-8ee9-e957ee765c45.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/ddfb9ec7-bcd9-4e67-b2a6-d96133675e32.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/3f1e89dc-a66c-4eb6-a1d6-5038d1a82350.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/afa48aac-ccf0-48dd-8f26-7a56b26c4d21.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/89d97acf-a51b-4410-ae45-1bec4ecfc502.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/9473cb17-0074-4f84-b65c-3e8d04588f64.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/7d852a75-118b-4abb-acd0-36547b48b98d.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/63502f6d-f6e7-4223-8990-c30338b84a6f.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/13299bdf-dcf0-4c24-b804-07e22d112d53.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/882b7a26-d261-448f-81ec-323e323bd0fd.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/12ef846b-927b-4abc-86b9-87ad25f3d2ad.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/e012294b-de34-4222-9ef0-56d42bbf36cf.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/535c2658-44f0-4dd0-964a-9984d1d79e74.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/107c1aad-e4bb-4342-bb3e-660fefdf3431.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/75d3d025-0eec-493a-bd12-c34594d354a8.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/6aae6196-87e4-4189-85d0-cd495e3f0646.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/f65f7fc1-2c38-4509-b139-9f4c33d73a1c.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/dbfa6ae6-88a1-43b2-bddd-eb28bba381fb.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/179d3b2f-79ad-4b49-9a97-3f7afd313ee4.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/6394135c-baa5-4a93-9831-0d0ae16bc3c0.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/e39f85d8-8eaf-42cc-92e4-96a670223fb0.gif',
];

const ROW_1_BASE = MARQUEE_IMAGES.slice(0, 11);
const ROW_2_BASE = MARQUEE_IMAGES.slice(11);

const ROW_1_ITEMS = [...ROW_1_BASE, ...ROW_1_BASE, ...ROW_1_BASE];
const ROW_2_ITEMS = [...ROW_2_BASE, ...ROW_2_BASE, ...ROW_2_BASE];

export const MarqueeSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const updateOffset = () => {
      if (!sectionRef.current) return;
      const sectionTop = sectionRef.current.offsetTop;
      const nextOffset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(nextOffset);
    };

    updateOffset();
    window.addEventListener('scroll', updateOffset, { passive: true });
    window.addEventListener('resize', updateOffset, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateOffset);
      window.removeEventListener('resize', updateOffset);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1: moves RIGHT on scroll */}
        <div className="flex justify-center overflow-hidden">
          <div
            className="flex gap-3 shrink-0"
            style={{
              transform: `translateX(${offset - 200}px)`,
              willChange: 'transform',
            }}
          >
            {ROW_1_ITEMS.map((src, i) => (
              <img
                key={`r1-${i}`}
                src={src}
                alt={`3D showcase work ${(i % ROW_1_BASE.length) + 1}`}
                loading="lazy"
                className="w-[420px] h-[270px] shrink-0 rounded-2xl object-cover"
              />
            ))}
          </div>
        </div>

        {/* Row 2: moves LEFT on scroll */}
        <div className="flex justify-center overflow-hidden">
          <div
            className="flex gap-3 shrink-0"
            style={{
              transform: `translateX(${-(offset - 200)}px)`,
              willChange: 'transform',
            }}
          >
            {ROW_2_ITEMS.map((src, i) => (
              <img
                key={`r2-${i}`}
                src={src}
                alt={`3D showcase work ${ROW_1_BASE.length + (i % ROW_2_BASE.length) + 1}`}
                loading="lazy"
                className="w-[420px] h-[270px] shrink-0 rounded-2xl object-cover"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
