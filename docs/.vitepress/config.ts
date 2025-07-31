import { defineConfig } from 'vitepress'
import { fileURLToPath } from 'url'
import taskListsModule from 'markdown-it-task-lists'
const taskLists = taskListsModule


export default defineConfig({
  title: "FluentEng",
  description: "A VitePress-powered documentation site for English learning",
  lang: 'Simple Chinese',
  head: [
    ['link', { rel: 'icon', href: '/icons/favicon.ico' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/icons/favicon-32x32.png' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/icons/favicon-16x16.png' }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/icons/apple-touch-icon.png' }],
    ['link', {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,400;0,700;1,400;1,700&display=swap'
    }],
    ['link', {
      rel: 'preconnect',
      href: 'https://fonts.googleapis.com'
    }],
    ['link', {
      rel: 'preconnect',
      href: 'https://fonts.gstatic.com',
      crossorigin: ''
    }]
  ],
  themeConfig: {
    logo: '/icons/logo.png',
    // 导航栏
    nav: [
      { text: '🏠 首页', link: '/' },
      { text: '🛠️ 指南', link: '/guide/' },
      { text: '🌍 场景对话', link: '/dialogue/' },
      { text: '🎙️ 英语播客', link: '/podcast/' }
    ],
    
    // 侧边栏
    sidebar: [
      {
        text: '🛠️ 指南',
        items: [
          { text: '🎯 介绍', link: '/guide/introduction' },
          { text: '🚀 快速开始', link: '/guide/getting-started' }
        ]
      },
      {
        text: '🌍 场景对话',
        collapsed: false,
        items: [
          { text: '🎞 场景总览', link: '/dialogue/' },
          {
            text: '📷 日常生活',
            collapsed: false,
            items: [
              { text: '📋 介绍', link: '/dialogue/daily-life/' },
              { text: '🍽️ 餐厅用餐', link: '/dialogue/daily-life/restaurant' },
              { text: '🛍️ 消费购物', link: '/dialogue/daily-life/shopping' },
              { text: '🚌 交通出行', link: '/dialogue/daily-life/transportation' },
              { text: '🙋🏻 寒暄闲谈', link: '/dialogue/daily-life/small-talk' },
              { text: '💪🏻 健身锻炼', link: '/dialogue/daily-life/exercise' }
            ]
          },
          {
            text: '💼 职场商务',
            collapsed: false,
            items: [
              { text: '📋 介绍', link: '/dialogue/business/' },
              { text: '🗓️ 会议交流', link: '/dialogue/business/meeting' },
              { text: '📧 邮件往来', link: '/dialogue/business/email' },
              { text: '🎤 演讲展示', link: '/dialogue/business/presentation' },
              { text: '🤝 商务洽谈', link: '/dialogue/business/negotiation' },
              { text: '👨🏻‍💼 求职面试', link: '/dialogue/business/interview' },
            ]
          },
          {
            text: '🛫️ 旅游出行',
            collapsed: false,
            items: [
              { text: '📋 介绍', link: '/dialogue/travel/' },
              { text: '🛏️ 酒店住宿', link: '/dialogue/travel/hotel' },
              { text: '🛬️ 机场出行', link: '/dialogue/travel/airport' },
              { text: '🚌 公共交通', link: '/dialogue/travel/public-transport' },
              { text: '🎢 景点游览', link: '/dialogue/travel/sightseeing' },
              { text: '🍽️ 餐厅用餐', link: '/dialogue/travel/restaurant' }
            ]
          }
        ]
      },
      {
        text: '🎙 英语播客',
        collapsed: false,
        items: [
          { text: '📋 播客学习介绍', link: '/podcast/' },
          {
            text: '🔊 每日英语',
            collapsed: false,
            items: [
              { text: '📋 概述', link: '/podcast/daily/' },
              { text: '🔊 ESL Pod', link: '/podcast/daily/esl-pod' },
              {
                text: '🔊 ELLLO',
                collapsed: false,
                items: [
                  { text: '📋 概述', link: '/podcast/daily/elllo/' },
                  {
                    text: '1501+',
                    link: '/podcast/daily/elllo/1501+/1536',
                    collapsed: false,
                    items: [
                      { text: '1532 AI and Robotics', link: '/podcast/daily/elllo/1501+/1532' },
                      { text: '1535 Vacation at the Beach', link: '/podcast/daily/elllo/1501+/1535' },
                      { text: '1536 The Joy of Airports', link: '/podcast/daily/elllo/1501+/1536' }
                    ]
                  }
                ]
              },
              { text: '🔊 6 Minute English', link: '/podcast/daily/6-minute-english' }
            ]
          },
          {
            text: '📰 新闻播客',
            collapsed: false,
            items: [
              { text: '📋 概述', link: '/podcast/news/' },
              { text: 'BBC News', link: '/podcast/news/bbc-news' },
              { text: 'CNN News', link: '/podcast/news/cnn-news' },
              { text: 'NPR News', link: '/podcast/news/npr-news' }
            ]
          },
          {
            text: '📖 故事播客',
            collapsed: false,
            items: [
              { text: '📋 概述', link: '/podcast/story/' },
              { text: 'StoryNory', link: '/podcast/story/storynory' },
              { text: 'The Moth', link: '/podcast/story/the-moth' }
            ]
          },
          {
            text: '🎙 访谈播客',
            collapsed: false,
            items: [
              { text: '📋 概述', link: '/podcast/interview/' },
              { text: '🔊 TED Radio Hour', link: '/podcast/interview/ted-radio-hour' },
              {
                text: '🔊 Fresh Air',
                collapsed: false,
                items: [
                  { text: '📋 概述', link: '/podcast/interview/fresh-air' },
                  { text: '🎤 Steve Jobs-Future of the web', link: '/podcast/interview/fresh-air/Steve_Jobs_on_the_Future_of_the_Web' },
                  { text: '🎤 Steve Jobs-CS is a liberal art', link: '/podcast/interview/fresh-air/Steve_Jobs_Computer_Science_Is_A_Liberal_Art_Archive_I'}
                ]
              }
            ]
          }
        ]
      }
    ],

    // 社交链接
    socialLinks: [
      { icon: 'github', link: 'https://github.com/benjame/' }
    ],

    // 页脚配置
    footer: {
      message: '🛠️ Built with VitePress ⚡️',
      copyright: '© 2024-present Jensen Yu'
    }
  },
  vite: {
    resolve: {
      alias: {
        '@components': fileURLToPath(new URL('./components', import.meta.url))
      }
    }
  },
  vue: {
    template: {
      compilerOptions: {
        isCustomElement: (tag) => {
          return false
        }
      }
    }
  },
  markdown: {
    // 启用 GitHub 风格的 Markdown 特性
    config: (md) => {
      // 添加 markdown-it-task-lists 插件
      md.use(taskLists, {
        enabled: true,
        label: true,
        labelAfter: true
      })
    }
  }
})