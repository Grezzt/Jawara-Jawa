import localFonts from 'next/font/local'

const gilroy = localFonts({
  src: [
    {
      path: './Gilroy-Bold.ttf',
      weight: '700',
      style: 'normal',
    },
    {
      path: './Gilroy-Heavy.ttf',
      weight: '900',
      style: 'normal',
    },
    {
      path: './Gilroy-Light.ttf',
      weight: '300',
      style: 'normal',
    },
    {
      path: './Gilroy-Medium.ttf',
      weight: '500',
      style: 'normal',
    },
    {
      path: './Gilroy-Regular.ttf',
      weight: '400',
      style: 'normal',
    },
  ],
  display: 'swap',
  preload: true,
  variable: '--font-gilroy',
})

export default gilroy
