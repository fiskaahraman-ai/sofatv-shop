'use client';
import { Fragment, ViewTransition, startTransition, useState } from 'react';
import { activePlans, screenOptions, fmt, perMonth, planName, included } from '@/config/pricing';
import { waLink } from '@/config/site';
import { IconCheck } from './Icons';

// The 1/2/3-screens switch re-keys the cards inside a React <ViewTransition>, so the prices cross-fade
// where the browser supports view transitions and simply swap everywhere else.
const Swap = ViewTransition || Fragment;

const base3 = (screens) => activePlans.find((p) => p.months === 3).prices[screens];

export default function PricingCards({ idPrefix = 'plans', defaultScreens = 1 }) {
  const [screens, setScreens] = useState(defaultScreens);
  const choose = (n) => startTransition(() => setScreens(n));

  return (
    <div className="sf-plans">
      <div className="sf-switch-row">
        <p className="sf-switch-label" id={`${idPrefix}-label`}>Screens watching at the same time</p>
        <div className="sf-switch" role="radiogroup" aria-labelledby={`${idPrefix}-label`}>
          {screenOptions.map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={screens === n}
              className={`sf-switch-opt${screens === n ? ' is-on' : ''}`}
              onClick={() => choose(n)}
            >
              {n} {n === 1 ? 'screen' : 'screens'}
            </button>
          ))}
        </div>
      </div>

      <Swap key={screens} {...(ViewTransition ? { default: 'auto' } : {})}>
        <div className="sf-plan-grid">
          {activePlans.map((p) => {
            const price = p.prices[screens];
            const full = base3(screens) * (p.months / 3);
            const saving = p.months === 3 ? 0 : Math.round((1 - price / full) * 100);
            const discountSave = screens === 2 ? (p.prices[1] * 2 - price) : 0;
            const msg = `Hello Sofa TV, I would like the ${p.months}-month plan for ${screens} ${screens === 1 ? 'screen' : 'screens'} (${fmt(price)}).`;
            return (
              <article key={p.id} className={`sf-plan${p.recommended ? ' is-pick' : ''}`}>
                <div className="sf-plan-head">
                  <h3>{planName(p.months)}</h3>
                  {p.recommended && <span className="sf-badge">Recommended</span>}
                </div>
                <p className="sf-plan-price"><span>{fmt(price)}</span> total</p>
                <p className="sf-plan-month">{perMonth(price, p.months)} a month</p>
                <p className="sf-plan-note">
                  {saving > 0 ? `Save ${saving}% against the 3-month plan` : 'Shortest plan, same lineup'}
                  {discountSave > 0 ? `. 10% off for 2 screens: save ${fmt(discountSave)}` : ''}
                </p>
                <ul className="sf-plan-list">
                  <li><IconCheck width={18} height={18} />{screens} {screens === 1 ? 'screen' : 'screens'} at once</li>
                  {included.map((t) => (
                    <li key={t}><IconCheck width={18} height={18} />{t}</li>
                  ))}
                </ul>
                <a className={p.recommended ? 'sf-btn sf-btn--wa' : 'sf-btn sf-btn--ghost'} href={waLink(msg)} target="_blank" rel="noopener noreferrer" aria-label={`Get started with the ${p.months}-month plan`}>Get started</a>
              </article>
            );
          })}
        </div>
      </Swap>
    </div>
  );
}
