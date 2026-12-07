import { useQuery } from '@tanstack/react-query'
import axios from '@/store/axios'

import type { CategoryData, UserData, urlQuery } from '@/types/Datas'
import type {
  AssignmentsData,
  AssignmentUserData,
  AssignmentTaskData,
} from '@/types/Datas'
import type { PageResponse } from '@/types/Axios'
import type { AxiosError } from '@/types/Axios'

function getCategoryAll(key: 'PACKAGE' | 'PHOTO') {
  // 카테고리 데이터를 가져오는 쿼리
  const { isPending, error, data, refetch } = useQuery<
    Array<CategoryData>,
    AxiosError
  >({
    queryKey: [key + 'categoryData'],
    queryFn: async () => {
      const { data } = await axios.get(`/v1/category/${key}`)
      return data.response
    },
    retry: 1,
    refetchOnWindowFocus: true,
  })

  return {
    isPending,
    error,
    data,
    refetch,
  }
}

function getMyData() {
  // 내 정보를 가져오는 쿼리
  const { isPending, error, data, refetch } = useQuery<UserData>({
    queryKey: ['myData'],
    queryFn: async () => {
      const { data } = await axios.get(`/v1/admin/admin`)
      return data.response
    },
    retry: 1,
    refetchOnWindowFocus: true,
  })

  return {
    isPending,
    error,
    data,
    refetch,
  }
}

function getAdminList(key: 'PACKAGE' | 'PHOTO') {
  // 관리자 목록을 가져오는 쿼리
  const { isPending, error, data, refetch } = useQuery<Array<UserData>>({
    queryKey: [key + 'adminList'],
    queryFn: async () => {
      const { data } = await axios.get(`/v1/admin/${key}`)
      return data.response
    },
    retry: 1,
    refetchOnWindowFocus: true,
  })

  return {
    isPending,
    error,
    data,
    refetch,
  }
}

function getAssignmentsData(queryObject: urlQuery) {
  // 프로젝트 목록이 가져오는 쿼리
  const { isPending, error, data, refetch } = useQuery<
    PageResponse<AssignmentsData>
  >({
    queryKey: ['assignmentsData'],
    queryFn: () =>
      axios(`/v1/project?${new URLSearchParams(queryObject).toString()}`).then(
        async (res) => {
          const result = await res.data
          return result.response
        },
      ),
    refetchOnWindowFocus: true,
  })
  return {
    isPending,
    error,
    data,
    refetch,
  }
}

function getAssignmentUserData(queryObject: urlQuery) {
  // 프로젝트 목록이 가져오는 쿼리
  const { isPending, error, data, refetch } = useQuery<
    PageResponse<AssignmentUserData>
  >({
    queryKey: ['assignmentUserData' + queryObject.adminId],
    queryFn: () =>
      axios(
        `/v1/project-package-admin-task?${new URLSearchParams(queryObject).toString()}`,
      ).then(async (res) => {
        const result = await res.data
        return result.response
      }),
    refetchOnWindowFocus: true,
  })
  return {
    isPending,
    error,
    data,
    refetch,
  }
}

function getAssignmentsCompleteData(queryObject: urlQuery) {
  // 프로젝트 완료목록을 가져오는 쿼리
  const { isPending, error, data, refetch } = useQuery<
    PageResponse<AssignmentTaskData>
  >({
    queryKey: ['assignmentsCompleteData'],
    queryFn: () =>
      axios(
        `/v1/project-package-admin-task/end?${new URLSearchParams(queryObject).toString()}`,
      ).then(async (res) => {
        const result = await res.data
        return result.response
      }),
    refetchOnWindowFocus: true,
  })
  return {
    isPending,
    error,
    data,
    refetch,
  }
}

/**
 * 휴일 목록을 가져오는 쿼리
 * @param queryObject startDate | endDate = yyyy-LL-dd
 * @returns Array<yyyy-LL-dd>
 */
function getHoliday(queryObject: urlQuery) {
  const { isPending, error, data, refetch } = useQuery<Array<string>>({
    queryKey: ['holiday'],
    queryFn: async () =>
      axios(
        `/v1/common/holiday?${new URLSearchParams(queryObject).toString()}`,
      ).then(async (res) => {
        const result = await res.data
        return result.response.holidays
      }),
    retry: 1,
    refetchOnWindowFocus: true,
  })

  return {
    isPending,
    error,
    data,
    refetch,
  }
}

export {
  getCategoryAll,
  getMyData,
  getAdminList,
  getAssignmentsData,
  getAssignmentUserData,
  getAssignmentsCompleteData,
  getHoliday,
}
