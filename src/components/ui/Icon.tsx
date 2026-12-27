const paths = {
  leaf: 'M12 21V10m0 0c0-3.5 2.5-6 6.5-6.5 0 4-2.5 6.5-6.5 6.5Zm0 4c0-3-2-5-5.5-5.5 0 3.5 2 5.5 5.5 5.5Z',
  seal: 'M7 3.5h7l3.5 3.5v13.5H7ZM14 3.5V7h3.5M10 12.5l1.5 1.5 3-3.5',
  sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0-13v2m0 14v2m9-9h-2M5 12H3m15.4-6.4-1.4 1.4M7 17l-1.4 1.4m0-12.8L7 7m10 10 1.4 1.4',
  truck: 'M3 6.5h11v9H3Zm11 3h4l3 3v3h-7M7 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z',
  box: 'M4 7.5 12 3.5l8 4v9l-8 4-8-4Zm0 0 8 4 8-4M12 11.5v9M8 5.5l8 4',
  bag: 'M5 8h14l-1 12H6L5 8Zm4 0V6.5a3 3 0 0 1 6 0V8',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6 6 18',
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  chat: 'M4 19.5 5.5 15A7.5 7.5 0 1 1 9 18.5Z',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v4.5l3 2',
  drop: 'M12 3.5s6 6.5 6 10.5a6 6 0 0 1-12 0c0-4 6-10.5 6-10.5Z',
  basket: 'M3.5 9.5h17l-1.8 9.2a1.5 1.5 0 0 1-1.5 1.3H6.8a1.5 1.5 0 0 1-1.5-1.3ZM8 9.5 11 4m5 5.5L13 4M8.5 13v3.5m3.5-3.5v3.5m3.5-3.5v3.5',
  down: 'm6 9 6 6 6-6',
  up: 'm6 15 6-6 6 6',
  left: 'm15 6-6 6 6 6',
  right: 'm9 6 6 6-6 6',
  check: 'm5 12.5 4.5 4.5L19 7.5',
  copy: 'M9 9h10.5v11.5H9ZM15 9V4.5H4.5V16H9',
  hand: 'M3 14.5h3.5l3 1.5h3.5a1.5 1.5 0 0 1 0 3H9m4 0h3.5l4.5-3.5a1.4 1.4 0 0 0-2-2L16 15M12 10.5S8.5 8.4 8.5 6.3a1.8 1.8 0 0 1 3.5-.7 1.8 1.8 0 0 1 3.5.7c0 2.1-3.5 4.2-3.5 4.2Z',
  sprout: 'M12 20v-7m0 0c0-3 2-5 6-5 0 3-2 5-6 5Zm0-2c0-2.5-1.7-4.5-5-4.5 0 2.5 1.7 4.5 5 4.5ZM5 20h14',
  jar: 'M8 3.5h8v3H8ZM7 6.5h10a1 1 0 0 1 1 1V19a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 19V7.5a1 1 0 0 1 1-1Zm5 5.5c0 2 1.5 3.5 3.5 3.5 0-2-1.5-3.5-3.5-3.5Zm0 0v4',
  card: 'M3.5 6.5h17v11h-17Zm0 3.5h17M7 14.5h3',
  pin: 'M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
} as const

export type IconName = keyof typeof paths

export function Icon({ name, className = 'size-5' }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}
