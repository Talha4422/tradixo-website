"use client";

import { useMemo, useState } from "react";
import { categories, grades, products } from "@/lib/products";
import { conditionGrades } from "@/lib/site";
import { EarbudsIcon, LaptopIcon, PhoneIcon, TabletIcon } from "./DeviceIcons";

const categoryIcon = {
  Smartphones: PhoneIcon,
  Laptops: LaptopIcon,
  Tablets: TabletIcon,
  Accessories: EarbudsIcon,
} as const;

function gradeMeta(code: string) {
  return conditionGrades.find((g) => g.code === code) ?? conditionGrades[0];
}

export default function ProductsGrid() {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [grade, setGrade] = useState<(typeof grades)[number]>("All");

  const filtered = useMemo(() => {
    return products.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (grade === "All" || p.grade === grade)
    );
  }, [category, grade]);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-colors ${
                category === c
                  ? "border-ink bg-ink text-paper"
                  : "border-line bg-paper text-ink hover:border-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="grade-filter" className="text-[13px] font-medium text-muted">
            Grade
          </label>
          <select
            id="grade-filter"
            value={grade}
            onChange={(e) => setGrade(e.target.value as typeof grade)}
            className="rounded-lg border border-line bg-paper px-3 py-2 text-[13px] font-medium outline-none focus:border-brand-600"
          >
            {grades.map((g) => (
              <option key={g} value={g}>
                {g === "All" ? "All grades" : gradeMeta(g).label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mt-4 text-[13px] text-muted" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "product" : "products"}
      </p>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => {
          const Icon = categoryIcon[p.category];
          const meta = gradeMeta(p.grade);
          return (
            <div key={p.id} className="card flex flex-col p-6">
              <div className="flex items-start justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-mist text-ink">
                  <Icon className="h-6 w-6" />
                </span>
                <span
                  className="badge border-line"
                  style={{ color: meta.color }}
                >
                  <span className="badge-dot" style={{ backgroundColor: meta.color }} />
                  {p.grade === "NEW" ? "New" : `Grade ${p.grade}`}
                </span>
              </div>
              <h3 className="mt-5 text-[16px] font-semibold tracking-tight">{p.name}</h3>
              <p className="mt-1 text-[13px] text-muted">{p.spec}</p>
              <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                <div>
                  <span className="text-[12px] text-muted">from</span>
                  <p className="text-[19px] font-semibold tracking-tight">€{p.priceFrom}</p>
                </div>
                <a href="/contact" className="btn-secondary !px-4 !py-2 !text-[13px]">
                  Request quote
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="mt-10 rounded-xl2 border border-dashed border-line p-10 text-center text-muted">
          No products match these filters yet. Try a different category or grade, or{" "}
          <a href="/contact" className="text-brand-600 underline">
            ask us directly
          </a>
          .
        </div>
      )}
    </div>
  );
}
