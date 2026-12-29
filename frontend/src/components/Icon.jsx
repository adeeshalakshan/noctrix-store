const PATHS = {
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-7 16-7 16 0',
  bag: 'M5 8h14l1 13H4zM8 8a4 4 0 0 1 8 0',
  home: 'M3 11l9-8 9 8v10h-6v-6H9v6H3z',
  shop: 'M4 7h16v14H4zM8 7V3h8v4',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'M5 5l14 14M19 5L5 19',
  heart: 'M12 20S3 14.5 3 8.5C3 4 9 3 12 7c3-4 9-3 9 1.5C21 14.5 12 20 12 20z',
  trash: 'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14',
}
export default function Icon({ name, className = 'w-5 h-5' }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d={PATHS[name]} /></svg>
}
