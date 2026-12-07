// 사용자 데이터
interface UserData {
  email: string
  id: string
  name: string
  roleType: string
  positionType: string
  teamType: string
}

// 카테고리에 사용되는 서브 데이터 타입
interface SubCategoryData {
  id: string
  mainScoreCategoryId?: string
  name: string
  score: string
  teamType: string
}

// 카테고리에 사용되는 데이터 타입
interface CategoryData {
  id: string
  name: string
  teamType: string
  subCategories: Array<SubCategoryData>
  score: string
}

// 업무분장에 사용되는 데이터타입
interface AssignmentsData {
  id: string
  name: string
  kickOffDate?: string
  department?: string
  requestFormType: string
  memo?: string
  divisionType: string
  processType: string
  channelType: string
  managerName?: string
  requiredCount?: number
  assignedCount?: number
  detailPageRequirementType?: string
  scheduleStartDate: string
  scheduleEndDate: string
  endDateTime?: string
  completionType: string
  targetDay?: string
  assignedList: string
  subCategoryId: number
  responsible: string
  number: number
  adminList: Array<{
    adminId: number
    adminProjectId: number
    name: string
  }>
}

interface AssignmentUserData {
  id: number
  projectPackageAdminId?: number
  name: string
  completionType?: string
  targetDay: string
  department: string
  requestFormType: string
  memo: string
  channelType: string
  requiredCount?: number
  subCategoryId: number
  responsible: string
  noticeCheckType?: string
  taskList?: Array<AssignmentTaskData>
}

interface AssignmentTaskData {
  id: number
  name: string
  projectName: string
  subCategoryId: number
  projectPackageAdminTaskId: number
  memo: string
  channelType: string
  responsible: string
  department: string
  requestFormType: string
  targetDay: string
  number: number
  packageStatusType: string
}

// 관리자 목록에 사용되는 데이터 타입
interface AdminListData {
  email: string
  id: number
  name: string
  roleType: string
  teamType: string
}

// 계정정보에 사용되는 데이터 타입
interface AccountData {
  id?: string
  name: string
  username?: string
  password?: string
  description?: string
  address?: string
}

// 샘플신청에 사용되는 데이터 타입
interface SampleData {
  applicationDate?: string
  applicationStatusType?: string
  receiptDate?: string
  productName: string
  productStorageType: string
  managerId?: string
  launchDate?: string
  launchStatus?: string
  productDate?: string
  remark?: string
  ea: string
  weight?: string
  arrivalStatusType?: string
  arrivalDate?: string
  arrivalRemark?: string
}

// 패키지 일정관리에 사용되는 데이터
interface PackageTaskData {
  id: number
  adminName: string
  adminProjectList: Array<{
    id: number
    name: string
    taskName: string
    divisionType: string
    channelType: string
    department: string
    targetDay: string
    memo: string
    number: number
    packageStatusType: string
    projectPackageAdminTaskId: number
    adminProjectPakageWokrList: Array<{
      projectPackageWorkId: number
      startDate: string
      endDate: string
      workType: string
      content: string
    }>
  }>
  adminVacationList: Array<{
    vacationId: number
    startDate: string
    vacationType: string
    content: string
  }>
}

interface PhotoTaskData {
  id: number
  workDate: string
  title: string
  content: string
  channelType: string
  colorType: string
  acceptType: string
  sampleReceivedStatusType: string
  latestMemo: string
}

interface PhotoRemarkData {
  id: number
  adminId: number
  adminName: string
  date: string
  colorType: string
  title: string
  content: string
}

interface PhotoTaskModalData extends PhotoTaskData {
  photoWorkId: number
}

// urlString query 타입
interface urlQuery {
  [key: string]: string
}

type AssignmentsTaskType = 'new_task' | 'modify_task' | 'new_project'

export type {
  UserData,
  SubCategoryData,
  CategoryData,
  AssignmentsData,
  AssignmentUserData,
  AssignmentTaskData,
  AdminListData,
  AccountData,
  SampleData,
  PackageTaskData,
  PhotoTaskData,
  PhotoRemarkData,
  PhotoTaskModalData,
  urlQuery,
  AssignmentsTaskType,
}
