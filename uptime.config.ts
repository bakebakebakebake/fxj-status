import { MaintenanceConfig, PageConfig, WorkerConfig } from './types/config'

const pageConfig: PageConfig = {
  title: 'FXJ Status',
  links: [
    { link: 'https://www.fxj.wiki', label: 'Home' },
    { link: 'https://www.fxj.wiki/blog', label: 'Blog' },
    { link: 'https://github.com/bakebakebakebake', label: 'GitHub', highlight: true },
  ],
}

const workerConfig: WorkerConfig = {
  monitors: [
    {
      id: 'fxj_home',
      name: 'FXJ Wiki',
      method: 'GET',
      target: 'https://www.fxj.wiki',
      tooltip: 'Homepage',
      statusPageLink: 'https://www.fxj.wiki',
      expectedCodes: [200],
      timeout: 10000,
    },
    {
      id: 'fxj_blog',
      name: 'Blog',
      method: 'GET',
      target: 'https://www.fxj.wiki/blog',
      tooltip: 'Blog index',
      statusPageLink: 'https://www.fxj.wiki/blog',
      expectedCodes: [200],
      timeout: 10000,
    },
    {
      id: 'fxj_waline',
      name: 'Waline',
      method: 'GET',
      target: 'https://waline.fxj.wiki/',
      tooltip: 'Comment service',
      statusPageLink: 'https://waline.fxj.wiki/',
      expectedCodes: [200],
      timeout: 10000,
    },
  ],
}

const maintenances: MaintenanceConfig[] = []

export { maintenances, pageConfig, workerConfig }
