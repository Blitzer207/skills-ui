import React, { useState } from 'react'

const platforms = ['本地', 'SSH 远程']

export function PlatformTabs() {
  const [active, setActive] = useState(0)

  return (
    <nav className="platform-tabs">
      {platforms.map((label, i) => (
        <button
          key={label}
          className={`platform-tabs__tab${i === active ? ' platform-tabs__tab--active' : ''}`}
          onClick={() => setActive(i)}
        >
          {label}
        </button>
      ))}
    </nav>
  )
}
