import { MoreHorizontal } from 'lucide-react'
import Dropdown, { DropdownItem, DropdownTitle } from './Dropdown'

export default function MoreMenu({ items, title, width = 'w-52', plain = false, onSelect }) {
  const btnClass = plain
    ? 'flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-primary-soft hover:text-primary'
    : 'flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-slate-600 transition-colors hover:border-primary-soft hover:bg-primary-soft hover:text-primary'

  return (
    <Dropdown
      width={width}
      trigger={
        <button className={btnClass} aria-label="More options">
          <MoreHorizontal size={16} />
        </button>
      }
    >
      {(close) => (
        <>
          {title && <DropdownTitle>{title}</DropdownTitle>}
          {items.map((label) => (
            <DropdownItem
              key={label}
              onClick={() => {
                onSelect?.(label)
                close()
              }}
            >
              {label}
            </DropdownItem>
          ))}
        </>
      )}
    </Dropdown>
  )
}