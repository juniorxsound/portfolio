import type { StaticImageData } from 'next/image'
import airplaneThumbnail from '@/public/images/thumbnails/airplane.jpg'

interface TimesProject {
  path: string
  title: string
  thumbnail: string | StaticImageData
  giftUrl?: string
}

// The portfolio supplies Gift Links for matching article paths. Set giftUrl here
// for stories whose Gift Link is maintained separately from the portfolio.
export const timesProjects: readonly TimesProject[] = [
  {
    path: '/interactive/2020/04/14/science/coronavirus-transmission-cough-6-feet-ar-ul.html',
    giftUrl:
      'https://www.nytimes.com/interactive/2020/04/14/science/coronavirus-transmission-cough-6-feet-ar-ul.html?unlocked_article_code=1.VlE.3F6v.yX1ztooPmzmk&smid=url-share',
    title: 'This 3-D Simulation Shows Why Social Distancing Is So Important',
    thumbnail:
      'https://static01.nyt.com/images/2020/04/13/science/cough-image-still-promo/cough-image-still-promo-threeByTwoLargeAt2X.jpg',
  },
  {
    path: '/interactive/2020/10/30/science/wear-mask-covid-particles-ul.html',
    giftUrl:
      'https://www.nytimes.com/interactive/2020/10/30/science/wear-mask-covid-particles-ul.html?unlocked_article_code=1.SFE.unZv.LEEedRQO9YKf&smid=url-share',
    title: 'Masks Work. Really. We’ll Show You How',
    thumbnail:
      'https://static01.nyt.com/images/2020/11/04/science/masks-explainer-static-promo/masks-explainer-static-promo-threeByTwoLargeAt2X-v5.png',
  },
  {
    path: '/interactive/2021/09/15/nyregion/empire-state-building-reopening-new-york.html',
    giftUrl:
      'https://www.nytimes.com/interactive/2021/09/15/nyregion/empire-state-building-reopening-new-york.html?unlocked_article_code=1.OlE.JmQa.bpzLP52kXDcl&smid=url-share',
    title: 'Why the Empire State Building, and New York, May Never Be the Same',
    thumbnail:
      'https://static01.nyt.com/images/2021/09/15/multimedia/esp-static-promo/esp-static-promo-threeByTwoLargeAt2X.jpg',
  },
  {
    path: '/interactive/2021/04/17/travel/flying-plane-covid-19-safety.html',
    giftUrl:
      'https://www.nytimes.com/interactive/2021/04/17/travel/flying-plane-covid-19-safety.html?unlocked_article_code=1.SFE.jjr0.femr6xYCiipA&smid=url-share',
    title: 'How Safe Are You From Covid When You Fly?',
    thumbnail: airplaneThumbnail,
  },
  {
    path: '/interactive/2022/02/17/sports/olympics/eileen-gu-halfpipe-ski.html',
    giftUrl:
      'https://www.nytimes.com/interactive/2022/02/17/sports/olympics/eileen-gu-halfpipe-ski.html?unlocked_article_code=1.VlE.2JRm.zwGTKf7LV9WK&smid=url-share',
    title:
      'See the Jumps, Twists and Grabs That Brought Eileen Gu Three Olympic Medals',
    thumbnail:
      'https://static01.nyt.com/images/2022/02/17/us/eileen-gu-halfpipe-ski-promo-1645156714167/eileen-gu-halfpipe-ski-promo-1645156714167-mediumSquareAt3X-v3.jpg',
  },
  {
    path: '/interactive/2021/sports/olympics/suni-lee-gymnastics.html',
    giftUrl:
      'https://www.nytimes.com/interactive/2021/sports/olympics/suni-lee-gymnastics.html?unlocked_article_code=1.VlE.Ph3F.5CFTBpv8S1nD&smid=url-share',
    title: 'Sunisa Lee Is Unmatched on Uneven Bars and Wants All-Around Glory',
    thumbnail:
      'https://static01.nyt.com/images/2021/07/21/sports/OLY-gymnastics-still-promo/OLY-gymnastics-still-promo-threeByTwoLargeAt2X-v2.png',
  },
  {
    path: '/interactive/2021/sports/olympics/adam-ondra-climbing.html',
    giftUrl:
      'https://www.nytimes.com/interactive/2021/sports/olympics/adam-ondra-climbing.html?unlocked_article_code=1.VlE.SZ3F.ZFRLp1DNv5Y1&smid=url-share',
    title:
      'There’s Nothing Adam Ondra Can’t Climb, but Is an Olympic Medal Out of Reach?',
    thumbnail:
      'https://static01.nyt.com/images/2021/07/21/sports/OLY-climbing-still-promo/OLY-climbing-still-promo-threeByTwoLargeAt2X.png',
  },
  {
    path: '/interactive/2021/07/31/sports/olympics/thompson-herah-track-100m-won-olympics.html',
    giftUrl:
      'https://www.nytimes.com/interactive/2021/07/31/sports/olympics/thompson-herah-track-100m-won-olympics.html?unlocked_article_code=1.VlE.AgF2.2Y3HcZ88IGDs&smid=url-share',
    title:
      'How Fast the Jamaican Sprinters Ran to Sweep the Women’s 100 Meters',
    thumbnail:
      'https://static01.nyt.com/images/2021/07/31/us/thompson-herah-track-100m-won-olympics-promo-1627743100374/thompson-herah-track-100m-won-olympics-promo-1627743100374-threeByTwoLargeAt2X-v4.jpg',
  },
  {
    path: '/interactive/2023/02/13/sports/football/kadarius-toney-punt-return-super-bowl-chiefs.html',
    giftUrl:
      'https://www.nytimes.com/interactive/2023/02/13/sports/football/kadarius-toney-punt-return-super-bowl-chiefs.html?unlocked_article_code=1.VlE.t12s.aJSkSNxnNIJR&smid=url-share',
    title:
      'See How Kansas City Secured Its Comeback With a 65-Yard Punt Return',
    thumbnail:
      'https://static01.nyt.com/images/2023/02/13/sports/kadarius-toney-punt-return-super-bowl-chiefs-promo/kadarius-toney-punt-return-super-bowl-chiefs-promo-mediumSquareAt3X.jpg',
  },
  {
    path: '/interactive/2022/12/03/sports/world-cup/richarlison-messi-pulisic-world-cup-goals.html',
    giftUrl:
      'https://www.nytimes.com/interactive/2022/12/03/sports/world-cup/richarlison-messi-pulisic-world-cup-goals.html?unlocked_article_code=1.VlE.gP_C.OUpyDA1naBKM&smid=url-share',
    title:
      'Richarlison, Messi and Pulisic: Three Stunning Goals Frozen in Time',
    thumbnail:
      'https://static01.nyt.com/images/2022/12/03/sports/richarlison-messi-pulisic-world-cup-goals-promo/richarlison-messi-pulisic-world-cup-goals-promo-mediumSquareAt3X.jpg',
  },
  {
    path: '/interactive/2022/11/29/sports/world-cup/iran-usa-world-cup-goal-pulisic.html',
    giftUrl:
      'https://www.nytimes.com/interactive/2022/11/29/sports/world-cup/iran-usa-world-cup-goal-pulisic.html?unlocked_article_code=1.VlE.ccPb.4LenXmTeyimn&smid=url-share',
    title:
      'Watch Christian Pulisic Send the U.S. Past Iran and Into the Knockout Rounds',
    thumbnail:
      'https://static01.nyt.com/images/2022/11/29/sports/usa-iran-world-cup-goal-promo/usa-iran-world-cup-goal-promo-mediumSquareAt3X-v2.jpg',
  },
  {
    path: '/interactive/2022/11/27/sports/world-cup/spain-germany-world-cup-goal.html',
    giftUrl:
      'https://www.nytimes.com/interactive/2022/11/27/sports/world-cup/spain-germany-world-cup-goal.html?unlocked_article_code=1.VlE.Nqgr.4jOIcBnC2oCC&smid=url-share',
    title: 'Germany’s Late Equalizer Revives Its World Cup Hopes',
    thumbnail:
      'https://static01.nyt.com/images/2022/11/27/sports/spain-germany-world-cup-goal-promo/spain-germany-world-cup-goal-promo-mediumSquareAt3X.jpg',
  },
  {
    path: '/interactive/2022/11/23/sports/world-cup/canada-belgium-world-cup-goal-batshuayi.html',
    giftUrl:
      'https://www.nytimes.com/interactive/2022/11/23/sports/world-cup/canada-belgium-world-cup-goal-batshuayi.html?unlocked_article_code=1.VlE.uz6U.kvpIBv-Y0CHy&smid=url-share',
    title: 'Belgium’s Long-Ball Goal Sinks a Determined Canada',
    thumbnail:
      'https://static01.nyt.com/images/2022/11/23/sports/belgium-canada-playername-goal-tktk-promo/belgium-canada-playername-goal-tktk-promo-mediumSquareAt3X.jpg',
  },
  {
    path: '/interactive/2022/11/21/sports/world-cup/wales-usmnt-world-cup-goal-pulisic.html',
    giftUrl:
      'https://www.nytimes.com/interactive/2022/11/21/sports/world-cup/wales-usmnt-world-cup-goal-pulisic.html?unlocked_article_code=1.VlE.WvZR.yLq5HRAs0H8x&smid=url-share',
    title: 'How Pulisic Crafted the U.S. Goal in Its World Cup Opener',
    thumbnail:
      'https://static01.nyt.com/images/2022/11/21/sports/wales-usmnt-world-cup-goal-pulisic-promo/wales-usmnt-world-cup-goal-pulisic-promo-mediumSquareAt3X.jpg',
  },
  {
    path: '/interactive/2022/07/08/nyregion/bronx-fire-nyc.html',
    giftUrl:
      'https://www.nytimes.com/interactive/2022/07/08/nyregion/bronx-fire-nyc.html?unlocked_article_code=1.VlE.dLuw.y7FHtNnUvQMw&smid=url-share',
    title: 'The Chain of Failures That Left 17 Dead in a Bronx Apartment Fire',
    thumbnail:
      'https://static01.nyt.com/images/2022/07/07/us/bronx-fire-nyc-promo-1657248673457/bronx-fire-nyc-promo-1657248673457-mediumSquareAt3X.jpg',
  },
  {
    path: '/interactive/2022/05/13/us/covid-deaths-us-one-million.html',
    giftUrl:
      'https://www.nytimes.com/interactive/2022/05/13/us/covid-deaths-us-one-million.html?unlocked_article_code=1.VlE.r2fM.p1sIkybRZkoz&smid=url-share',
    title: 'How America Lost One Million People',
    thumbnail:
      'https://static01.nyt.com/images/2022/05/13/us/one-million-covid-deaths-promo-1652488883514/one-million-covid-deaths-promo-1652488883514-mediumSquareAt3X.jpg',
  },
  {
    path: '/interactive/2022/02/08/sports/olympics/eileen-gu-big-air.html',
    giftUrl:
      'https://www.nytimes.com/interactive/2022/02/08/sports/olympics/eileen-gu-big-air.html?unlocked_article_code=1.VlE.0zGz.Y9bTOTPeSyKf&smid=url-share',
    title: 'How Eileen Gu Won Gold in Big Air With Two Giant Jumps',
    thumbnail:
      'https://static01.nyt.com/images/2022/02/08/us/eileen-gu-big-air-promo-1644306650118/eileen-gu-big-air-promo-1644306650118-mediumSquareAt3X-v4.jpg',
  },
  {
    path: '/interactive/2022/02/06/sports/olympics/zoi-sadowski-synott-gold-snowboarding.html',
    giftUrl:
      'https://www.nytimes.com/interactive/2022/02/06/sports/olympics/zoi-sadowski-synott-gold-snowboarding.html?unlocked_article_code=1.VlE.wxxu.QOGoFiYxHuEj&smid=url-share',
    title: 'The Jumps That Gave Zoi Sadowski-Synnott Gold in Slopestyle',
    thumbnail:
      'https://static01.nyt.com/images/2022/02/06/us/zoi-sadowski-synott-gold-snowboarding-promo-1644138356256/zoi-sadowski-synott-gold-snowboarding-promo-1644138356256-threeByTwoLargeAt2X-v2.jpg',
  },
  {
    path: '/interactive/2021/09/01/us/miami-building-collapse.html',
    giftUrl:
      'https://www.nytimes.com/interactive/2021/09/01/us/miami-building-collapse.html?unlocked_article_code=1.VlE.XiQb.iYV5gUZKnhZn&smid=url-share',
    title: 'The Surfside Condo Was Flawed and Failing. Here’s a Look Inside.',
    thumbnail:
      'https://static01.nyt.com/images/2021/06/29/us/miami-building-collapse-1630339590309/miami-building-collapse-1630339590309-threeByTwoLargeAt2X.jpg',
  },
  {
    path: '/interactive/2021/08/04/sports/olympics/sydney-mclaughlin-hurdles-400m-olympics.html',
    giftUrl:
      'https://www.nytimes.com/interactive/2021/08/04/sports/olympics/sydney-mclaughlin-hurdles-400m-olympics.html?unlocked_article_code=1.VlE.hmr0.rDrwit-Utrc9&smid=url-share',
    title: 'How Sydney McLaughlin Beat Her Own World Record to Win Gold',
    thumbnail:
      'https://static01.nyt.com/images/2021/08/03/us/sydney-mclaughlin-hurdles-400m-olympics-promo-1628048697861/sydney-mclaughlin-hurdles-400m-olympics-promo-1628048697861-threeByTwoLargeAt2X-v3.jpg',
  },
  {
    path: '/interactive/2021/08/01/sports/olympics/jacobs-track-100m-won-olympics.html',
    giftUrl:
      'https://www.nytimes.com/interactive/2021/08/01/sports/olympics/jacobs-track-100m-won-olympics.html?unlocked_article_code=1.VlE.LNsa.Whf_rU-LAlh7&smid=url-share',
    title: 'How the World’s Fastest Men Battled for Gold in 10 Seconds',
    thumbnail:
      'https://static01.nyt.com/images/2021/08/01/us/jacobs-track-100m-won-olympics-promo-1627829522355/jacobs-track-100m-won-olympics-promo-1627829522355-threeByTwoLargeAt2X-v2.jpg',
  },
  {
    path: '/interactive/2021/07/31/sports/olympics/katie-ledecky-swimming-free-olympics.html',
    giftUrl:
      'https://www.nytimes.com/interactive/2021/07/31/sports/olympics/katie-ledecky-swimming-free-olympics.html?unlocked_article_code=1.VlE.X3ez.yiJerW-DFMLw&smid=url-share',
    title: 'For Katie Ledecky, the Longer the Race the Better',
    thumbnail:
      'https://static01.nyt.com/images/2021/07/30/us/katie-ledecky-swimming-free-olympics-promo-1627700402239/katie-ledecky-swimming-free-olympics-promo-1627700402239-threeByTwoLargeAt2X-v6.jpg',
  },
  {
    path: '/interactive/2021/07/25/sports/olympics/4x100-relay-swimming-olympics.html',
    giftUrl:
      'https://www.nytimes.com/interactive/2021/07/25/sports/olympics/4x100-relay-swimming-olympics.html?unlocked_article_code=1.VlE.i_1g.IEXSx4hsI6rR&smid=url-share',
    title: 'Australia Dominates Again in the Women’s 4x100 Freestyle Relay',
    thumbnail:
      'https://static01.nyt.com/images/2021/07/25/us/4x100-relay-swimming-olympics-promo-1627187055370/4x100-relay-swimming-olympics-promo-1627187055370-threeByTwoLargeAt2X-v2.jpg',
  },
  {
    path: '/interactive/2020/world/coronavirus-tips-advice.html',
    giftUrl:
      'https://www.nytimes.com/interactive/2020/world/coronavirus-tips-advice.html?unlocked_article_code=1.VlE.NRMv.UydPJ5EyraPa&smid=url-share',
    title: 'Coronavirus Tips, Advice and Answers to Your New Questions',
    thumbnail: '/images/thumbnails/qa.png',
  },
  {
    path: '/interactive/2019/09/25/world/americas/hurricane-dorian-abaco-island-bahamas.html',
    giftUrl:
      'https://www.nytimes.com/interactive/2019/09/25/world/americas/hurricane-dorian-abaco-island-bahamas.html?unlocked_article_code=1.VlE.BLo-.fjX0Mdx2vZpn&smid=url-share',
    title: 'They Survived Hurricane Dorian. Their Community Will Not.',
    thumbnail: '/images/thumbnails/dorian.png',
  },
]
