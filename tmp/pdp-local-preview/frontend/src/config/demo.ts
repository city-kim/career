import { AxiosError } from 'axios'
import type { AxiosAdapter } from 'axios'
import { DateTime } from 'luxon'
import type { PackageTaskData, UserData } from '@/types/Datas'

export const isDemoMode =
  import.meta.env.DEV &&
  ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname)

const demoUser: UserData = {
  id: '1',
  name: '샘플 디자이너',
  email: 'designer@example.test',
  positionType: 'MEMBER',
  roleType: 'USER',
  teamType: 'PACKAGE',
}

const emptyPage = { content: [], totalPages: 0, totalElements: 0 }

function packageSchedule(startDate: string | null): PackageTaskData[] {
  const month = startDate
    ? DateTime.fromISO(startDate).plus({ days: 15 })
    : DateTime.local().startOf('month')
  const start = month.plus({ days: 6 })

  return [
    {
      id: 1,
      adminName: demoUser.name,
      adminVacationList: [],
      adminProjectList: [
        {
          id: 1,
          name: '신제품 패키지 디자인',
          taskName: '패키지 시안 작업',
          divisionType: '',
          channelType: '',
          department: '디자인팀',
          targetDay: start.plus({ days: 4 }).toFormat('yyyy-MM-dd'),
          memo: '',
          number: 1,
          packageStatusType: 'ING',
          projectPackageAdminTaskId: 1,
          adminProjectPakageWokrList: [
            {
              projectPackageWorkId: 1,
              startDate: start.toFormat('yyyy-MM-dd'),
              endDate: start.plus({ days: 3 }).toFormat('yyyy-MM-dd'),
              workType: 'WORK',
              content: '패키지 시안 작업',
            },
          ],
        },
      ],
    },
  ]
}

const demoGetResponses = new Map<string, unknown>([
  ['/v1/admin/admin', demoUser],
  ['/v1/admin/PACKAGE', [demoUser]],
  ['/v1/admin/PHOTO', []],
  ['/v1/category/PACKAGE', []],
  ['/v1/category/PHOTO', []],
  ['/v1/common/enum', { workType: { list: { WORK: '디자인' } } }],
  ['/v1/common/holiday', { holidays: [] }],
  ['/v1/project', emptyPage],
  ['/v1/project-package-admin-task', emptyPage],
  ['/v1/project-package-admin-task/end', emptyPage],
])

export const demoAdapter: AxiosAdapter = async (config) => {
  const url = new URL(config.url ?? '/', 'http://localhost')

  if (config.method !== 'get') {
    throw new AxiosError('로컬 데모에서는 조회만 가능합니다.')
  }

  const response =
    url.pathname === '/v1/project-package-admin-work'
      ? packageSchedule(url.searchParams.get('startDate'))
      : demoGetResponses.get(url.pathname)

  if (response === undefined) {
    throw new AxiosError(`로컬 데모 응답이 없습니다. ${url.pathname}`)
  }

  return {
    config,
    data: { response: structuredClone(response) },
    headers: {},
    status: 200,
    statusText: 'OK',
  }
}
