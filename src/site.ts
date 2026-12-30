export const storeUrl = 'https://apps.apple.com/jp/app/id1621669217'
// App Store Connectのキャンペーン計測（pt: プロバイダートークン、ct: 設置場所）
export const storeLink = (placement: string) =>
  `${storeUrl}?pt=119457422&ct=smart-mahjong-web-${placement}&mt=8`
export const supportUrl =
  'https://docs.google.com/forms/d/e/1FAIpQLSfI616MVOsPKiB43EpT7ObrmsICPtwwNRhIrNsi32ogQcMBCA/viewform?usp=sf_link'
export const helpBase = 'https://kazukimu.github.io/MahjongPointToolUsage/'
export const images = (process.env.PUBLIC_URL || '') + '/images/'

export const sections = [
  { id: 'features', title: '主な機能' },
  { id: 'howtouse', title: '使い方' },
  { id: 'pricing', title: '料金プラン' },
  { id: 'faq', title: 'よくある質問' },
]
