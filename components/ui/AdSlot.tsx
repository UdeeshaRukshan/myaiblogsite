interface AdSlotProps {
  slot: string
  format?: 'rectangle' | 'leaderboard' | 'responsive'
  className?: string
}

export default function AdSlot({ slot, format = 'responsive', className = '' }: AdSlotProps) {
  const getAdDimensions = () => {
    switch (format) {
      case 'rectangle':
        return 'w-80 h-64' // 300x250
      case 'leaderboard':
        return 'w-full h-24' // 728x90
      case 'responsive':
        return 'w-full min-h-[250px]'
      default:
        return 'w-full min-h-[250px]'
    }
  }

  return (
    <div className={`${getAdDimensions()} ${className}`}>
      {/* AdSense placeholder - replace with actual AdSense code */}
      <div className="bg-dark-card border border-dark-border rounded-lg flex items-center justify-center h-full">
        <div className="text-center text-gray-500">
          <div className="text-xs mb-1">Advertisement</div>
          <div className="text-xs opacity-60">AdSense Slot: {slot}</div>
        </div>
      </div>
    </div>
  )
}

export function AdSenseScript() {
  return (
    <>
      {/* Google AdSense Script - Add your AdSense ID */}
      <script
        async
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-YOUR_ADSENSE_ID"
        crossOrigin="anonymous"
      />
    </>
  )
}