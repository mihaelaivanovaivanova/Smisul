import Icon from '../icons/Icon';

interface TrustBulletsProps {
  items: string[];
}

/**
 * Same visual component as miswak-landing/TrustBullets.tsx, made
 * prop-driven instead of importing a hardcoded list — loofah has two
 * different bullet sets (one per model), swapped by the active tab.
 */
export default function TrustBullets({ items }: TrustBulletsProps) {
  return (
    <ul className="miswak-trust-bullets">
      {items.map((text) => (
        <li key={text} className="miswak-trust-bullets__item">
          <span className="miswak-trust-bullets__icon" aria-hidden="true">
            <Icon name="check" />
          </span>
          {text}
        </li>
      ))}
    </ul>
  );
}
