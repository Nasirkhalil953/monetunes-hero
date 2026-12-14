import { Seo } from '../seo/Seo';
import { ButtonLink } from '../components/ui/Button';

const plans = [
  {
    name: 'Artists & songwriters',
    price: 'Commission only',
    detail: 'Only on royalties we recover. No setup or monthly fees.',
    cta: 'Find my royalties',
    href: '/#find-royalties',
  },
  {
    name: 'Labels & publishers',
    price: 'Custom',
    detail: 'Full catalogue audits across 200+ societies with a dedicated team.',
    cta: 'Book a demo',
    href: '/#book-a-demo',
  },
];

export default function PricingPage() {
  return (
    <>
      <Seo route="pricing" />
      <section
        aria-labelledby="pricing-title"
        className="mx-auto max-w-content px-6 pb-24 pt-12 md:pt-20 lg:pt-24"
      >
        <h1
          id="pricing-title"
          className="reveal reveal-1 max-w-2xl text-balance text-5xl font-extrabold leading-display tracking-tight md:text-6xl"
        >
          Pay only when you <span className="text-accent">get paid</span>.
        </h1>
        <p className="reveal reveal-2 mt-6 max-w-copy text-base leading-relaxed text-fg-secondary md:text-lg">
          Placeholder pricing page for the routing and per route meta demo. Figures are
          illustrative.
        </p>
        <ul className="reveal reveal-3 mt-12 grid gap-4 md:grid-cols-2">
          {plans.map((plan) => (
            <li
              key={plan.name}
              className="flex flex-col rounded-sm border border-line bg-surface p-6 md:p-8"
            >
              <h2 className="text-sm font-medium text-fg-secondary">{plan.name}</h2>
              <p className="mt-3 text-3xl font-extrabold tracking-tight">{plan.price}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-fg-secondary">{plan.detail}</p>
              <ButtonLink href={plan.href} variant="outline" className="mt-8 self-start">
                {plan.cta}
              </ButtonLink>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
