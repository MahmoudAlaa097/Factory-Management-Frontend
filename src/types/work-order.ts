export type WorkOrderType = 'fault' | 'preventive' | 'task'

export interface BaseWorkOrder {
  id?: number
  type: WorkOrderType
  machine_id?: number
  technician_ids: number[]
  logged_by?: number | null
  start_time: string
  end_time?: string | null
  notes?: string
  created_at?: string
}

export interface FaultWorkOrder extends BaseWorkOrder {
  type: 'fault'
  affected_components: FaultAffectedLocation[]
}

export interface FaultAffectedLocation {
  section_id: number
  component_id: number
}

export interface PreventiveWorkOrder extends BaseWorkOrder {
  type: 'preventive'
  maintenance_type: string
  is_finished: boolean
}

export interface TaskWorkOrder extends BaseWorkOrder {
  type: 'task'
  task_title: string        // was 'title' — matches backend field name
  division_id?: number | null
}

export type WorkOrder =
  | FaultWorkOrder
  | PreventiveWorkOrder
  | TaskWorkOrder
