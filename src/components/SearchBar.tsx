import { useT } from '../i18n/i18n';
import { Icon } from './Icon';
import { IconButton } from './IconButton';

// The search box at the top of a list. Shows a clear button once something is typed.
type Props = { value: string; onChange: (next: string) => void; placeholder: string };

export function SearchBar({ value, onChange, placeholder }: Props) {
  const { t } = useT();
  return (
    <div className="relative">
      <Icon name="search" size={20} className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-inkSoft" />
      <input
        type="text"
        inputMode="search"
        enterKeyHint="search"
        dir={value ? 'auto' : undefined}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={t('searchLabel')}
        className={
          'min-h-tap w-full rounded-button border border-line bg-surface pe-11 ps-11 text-body font-medium text-ink ' +
          'placeholder:font-normal placeholder:text-inkSoft/90 focus:border-primary focus:outline focus:outline-[3px] focus:outline-accent'
        }
      />
      {value && <IconButton icon="close" label={t('searchClear')} className="absolute end-0 top-0" onClick={() => onChange('')} />}
    </div>
  );
}
