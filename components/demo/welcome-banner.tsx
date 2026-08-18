import { ButtonLink } from '@/vibes/soul/primitives/button-link';
import { SectionLayout } from '@/vibes/soul/sections/section-layout';

interface Props {
  className?: string;
  title?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export function WelcomeBanner({
  className,
  title = 'Welcome to the store',
  description = 'Paper, pens, and desks — a starter banner you can restyle or replace.',
  ctaLabel = 'Shop now',
  ctaHref = '/shop-all',
}: Props) {
  return (
    <SectionLayout className={className}>
      <div className="rounded-2xl bg-contrast-100 px-6 py-10 @xl:px-10 @xl:py-14">
        <h2 className="mb-3 font-heading text-3xl font-medium leading-none text-foreground @xl:text-4xl">
          {title}
        </h2>
        <p className="max-w-2xl text-lg text-contrast-500">{description}</p>
        {ctaLabel != null && ctaHref != null && (
          <ButtonLink className="mt-6" href={ctaHref} size="medium">
            {ctaLabel}
          </ButtonLink>
        )}
      </div>
    </SectionLayout>
  );
}
