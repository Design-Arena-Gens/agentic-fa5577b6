"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { format } from "date-fns";

import type { BiosimilarUpdate, FetchResult } from "../lib/fetch-news";
import {
  PIPELINE_CATEGORIES,
  type PipelineCategory,
  type TimeBucket,
} from "../lib/classification";
import { PHARMA_SOURCES } from "../lib/sources";
import { filterUpdates, timeframeOptions } from "../lib/update-utils";

type Props = {
  updates: BiosimilarUpdate[];
  errors: FetchResult["errors"];
};

const companyOptions = [
  { value: "all", label: "All companies" },
  ...PHARMA_SOURCES.map((source) => ({
    value: source.company,
    label: source.company,
  })),
];

const categoryOptions: { value: PipelineCategory | "all"; label: string }[] = [
  { value: "all", label: "All categories" },
  ...PIPELINE_CATEGORIES.map((category) => ({
    value: category,
    label: category,
  })),
];

const freshnessColors: Record<string, string> = {
  Hot: "bg-emerald-100 text-emerald-700 border-emerald-200",
  Recent: "bg-sky-100 text-sky-700 border-sky-200",
  Watch: "bg-amber-100 text-amber-800 border-amber-200",
  Archive: "bg-zinc-100 text-zinc-600 border-zinc-200",
};

const signalStyles = [
  "bg-indigo-100 text-indigo-700",
  "bg-purple-100 text-purple-700",
  "bg-amber-100 text-amber-700",
  "bg-rose-100 text-rose-700",
  "bg-slate-100 text-slate-700",
];

const formatDate = (iso: string) => format(new Date(iso), "MMM d, yyyy");

const uniqueCompanies = (updates: BiosimilarUpdate[]) =>
  new Set(updates.map((item) => item.company)).size;

export const NewsDashboard = ({ updates, errors }: Props) => {
  const [timeframe, setTimeframe] = useState<TimeBucket>("30d");
  const [company, setCompany] = useState<string | "all">("all");
  const [category, setCategory] = useState<PipelineCategory | "all">("all");
  const [search, setSearch] = useState("");

  const filtered = useMemo(
    () =>
      filterUpdates(updates, {
        timeframe,
        company,
        category,
        search,
      }),
    [updates, timeframe, company, category, search],
  );

  const grouped = useMemo(() => {
    const map = new Map<string, BiosimilarUpdate[]>();
    filtered.forEach((item) => {
      if (!map.has(item.company)) {
        map.set(item.company, []);
      }
      map.get(item.company)!.push(item);
    });
    return map;
  }, [filtered]);

  const mostRecent = filtered[0];

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 py-12">
      <header className="flex flex-col gap-4">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-900">
            Biosimilar Monitor
          </h1>
          <p className="mt-2 max-w-2xl text-base text-zinc-600">
            Aggregated press statements and releases from leading biosimilar
            manufacturers. Filter the signal, review follow-up SOPs, and keep
            competitive teams aligned.
          </p>
        </div>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-zinc-500">Total updates</p>
            <p className="mt-2 text-3xl font-semibold text-zinc-900">
              {filtered.length}
            </p>
          </article>

          <article className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-zinc-500">Companies</p>
            <p className="mt-2 text-3xl font-semibold text-zinc-900">
              {uniqueCompanies(filtered)}
            </p>
          </article>

          <article className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-zinc-500">Most recent</p>
            <p className="mt-2 text-lg font-semibold text-zinc-900">
              {mostRecent ? (
                <span>{formatDate(mostRecent.publishedAt)}</span>
              ) : (
                <span className="text-zinc-400">None</span>
              )}
            </p>
          </article>

          <article className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-zinc-500">Follow-up queue</p>
            <p className="mt-2 text-base text-zinc-900">
              {mostRecent ? mostRecent.sop.headline : "N/A"}
            </p>
          </article>
        </section>
      </header>

      <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-zinc-900">Filters</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <label className="flex flex-col gap-2 text-sm font-medium text-zinc-700">
            Timeframe
            <select
              className="h-10 rounded-xl border border-zinc-300 bg-white px-3 text-sm text-zinc-700 focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
              value={timeframe}
              onChange={(event) => setTimeframe(event.target.value as TimeBucket)}
            >
              {timeframeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium text-zinc-700">
            Company
            <select
              className="h-10 rounded-xl border border-zinc-300 bg-white px-3 text-sm text-zinc-700 focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
              value={company}
              onChange={(event) => setCompany(event.target.value as typeof company)}
            >
              {companyOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium text-zinc-700">
            Category
            <select
              className="h-10 rounded-xl border border-zinc-300 bg-white px-3 text-sm text-zinc-700 focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
              value={category}
              onChange={(event) =>
                setCategory(event.target.value as PipelineCategory | "all")
              }
            >
              {categoryOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium text-zinc-700">
            Search
            <input
              className="h-10 rounded-xl border border-zinc-300 px-3 text-sm text-zinc-700 focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
              placeholder="Search company, molecule, region..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
        </div>
      </section>

      {errors.length > 0 && (
        <section className="rounded-2xl border border-rose-200 bg-rose-50 p-5">
          <h2 className="text-sm font-semibold text-rose-700">Feed warnings</h2>
          <ul className="mt-3 space-y-1 text-sm text-rose-600">
            {errors.map((error) => (
              <li key={error.source.id}>
                {error.source.company}: {error.message}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="flex flex-col gap-8">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center text-sm text-zinc-500">
            No biosimilar updates match the current filters. Try widening the
            timeframe or clearing the query.
          </div>
        ) : (
          Array.from(grouped.entries()).map(([companyName, items]) => (
            <div
              key={companyName}
              className="rounded-3xl border border-zinc-200 bg-white shadow-sm"
            >
              <header className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 px-6 py-5">
                <div>
                  <h2 className="text-xl font-semibold text-zinc-900">
                    {companyName}
                  </h2>
                  <p className="text-sm text-zinc-500">
                    {items.length} update{items.length === 1 ? "" : "s"} ·{" "}
                    <Link
                      href={
                        PHARMA_SOURCES.find((source) => source.company === companyName)
                          ?.pressRoomUrl ?? "#"
                      }
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-zinc-700 underline decoration-dotted underline-offset-4 hover:text-zinc-900"
                    >
                      Press room
                    </Link>
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items[0]?.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </header>

              <ul className="divide-y divide-zinc-100">
                {items.map((item) => (
                  <li key={item.id} className="px-6 py-5">
                    <div className="flex flex-col gap-3 lg:grid lg:grid-cols-[1fr,320px] lg:items-start lg:gap-6">
                      <div className="flex flex-col gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${freshnessColors[item.freshness] ?? freshnessColors.Archive}`}
                          >
                            {item.freshness}
                          </span>
                          <span className="inline-flex items-center rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-600">
                            {item.category}
                          </span>
                          {item.detectedSignals.slice(0, 4).map((signal, index) => (
                            <span
                              key={signal}
                              className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${
                                signalStyles[index % signalStyles.length]
                              }`}
                            >
                              {signal}
                            </span>
                          ))}
                        </div>

                        <Link
                          href={item.link}
                          target="_blank"
                          rel="noreferrer"
                          className="text-lg font-semibold text-zinc-900 underline decoration-sky-200 underline-offset-4 hover:text-sky-600"
                        >
                          {item.title}
                        </Link>
                        <p className="text-sm leading-6 text-zinc-600">
                          {item.summary}
                        </p>
                        <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                          Published {formatDate(item.publishedAt)} · {item.domain}
                        </p>
                      </div>

                      <aside className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
                        <h3 className="text-sm font-semibold text-zinc-800">
                          SOP · {item.sop.headline}
                        </h3>
                        <ol className="space-y-2 text-xs text-zinc-600">
                          {item.sop.steps.map((step) => (
                            <li
                              key={`${step.owner}-${step.action}`}
                              className="flex gap-2 rounded-xl bg-white p-3 shadow-sm"
                            >
                              <div className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-zinc-900" />
                              <div>
                                <p className="font-medium text-zinc-800">
                                  {step.owner}
                                </p>
                                <p>{step.action}</p>
                                <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-zinc-400">
                                  Due in {step.dueWithinDays} day
                                  {step.dueWithinDays === 1 ? "" : "s"}
                                </p>
                              </div>
                            </li>
                          ))}
                        </ol>
                      </aside>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </section>
    </div>
  );
};
