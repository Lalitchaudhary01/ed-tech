"use client";

import { useState } from "react";
import type { LedgerRow } from "@/lib/data/landing";
import Reveal from "./Reveal";

export default function HelpLedger({ rows }: { rows: readonly LedgerRow[] }) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <ul className="ledger">
      {rows.map((row, idx) => {
        const isOpen = Boolean(openIds[row.id]);
        return (
          <Reveal as="li" key={row.id} delayIndex={idx} className={`row${isOpen ? " open" : ""}`}>
            <button
              type="button"
              className="rh"
              aria-expanded={isOpen}
              aria-controls={row.id}
              onClick={() => toggle(row.id)}
            >
              <h3>
                <span>{row.title}</span>
              </h3>
              <p>{row.summary}</p>
              <span className="ex">{row.example}</span>
              <span className="tg" aria-hidden="true">
                <svg viewBox="0 0 12 12">
                  <path d="M6 1v10M1 6h10" />
                </svg>
              </span>
            </button>
            <div className="more" id={row.id}>
              <div>
                <div className="box">
                  <span>{row.highlights[0]}</span>
                  <span>{row.highlights[1]}</span>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </ul>
  );
}
