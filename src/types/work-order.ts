export type WorkOrderType  = 'fault' | 'preventive' | 'task'
export type RequesterType  = 'division' | 'management'

export interface BaseWorkOrder {
  id?: number
  type: WorkOrderType
  date: string
  duration_minutes: number
  technician_ids: number[]
  logged_by?: number | null
  start_time?: string | null
  end_time?: string | null
  notes?: string
  created_at?: string
}

export interface FaultWorkOrder extends BaseWorkOrder {
  type: 'fault'
  machine_id: number
  affected_components: FaultAffectedLocation[]
}

export interface FaultAffectedLocation {
  section_id: number
  component_id: number
}

export interface PreventiveWorkOrder extends BaseWorkOrder {
  type: 'preventive'
  machine_id: number
  maintenance_type: string
}

export interface TaskWorkOrder extends BaseWorkOrder {
  type: 'task'
  task_title: string
  task_tag?: string | null
  requester_type: RequesterType | null
  requester_id: number | null
}

export type WorkOrder =
  | FaultWorkOrder
  | PreventiveWorkOrder
  | TaskWorkOrder
